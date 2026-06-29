from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from app.schemas.co2 import Co2StateResponse, Co2UpdateRequest, Co2WaveformResponse
from app.services.co2_service import co2_service

router = APIRouter(prefix="/api/co2", tags=["co2"])
ws_router = APIRouter(tags=["co2-ws"])


class ConnectionManager:
    def __init__(self) -> None:
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket) -> None:
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket) -> None:
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast_waveform(self) -> None:
        payload = co2_service.waveform().model_dump()
        stale: list[WebSocket] = []
        for connection in self.active_connections:
            try:
                await connection.send_json(payload)
            except RuntimeError:
                stale.append(connection)
        for connection in stale:
            self.disconnect(connection)


manager = ConnectionManager()


@router.get("/state", response_model=Co2StateResponse)
def get_state() -> Co2StateResponse:
    return Co2StateResponse(state=co2_service.state)


@router.get("/waveform", response_model=Co2WaveformResponse)
def get_waveform() -> Co2WaveformResponse:
    return co2_service.waveform()


@router.post("/update", response_model=Co2WaveformResponse)
async def update_co2(request: Co2UpdateRequest) -> Co2WaveformResponse:
    co2_service.update(request)
    waveform = co2_service.waveform()
    await manager.broadcast_waveform()
    return waveform


@ws_router.websocket("/ws/co2")
async def co2_websocket(websocket: WebSocket) -> None:
    await manager.connect(websocket)
    await websocket.send_json(co2_service.waveform().model_dump())
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)


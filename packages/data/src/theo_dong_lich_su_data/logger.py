from __future__ import annotations

import logging
import os
import sys
from datetime import UTC, datetime
from typing import TextIO

ANSI_RESET = "\033[0m"
ANSI_COLORS = {
    "DEBUG": "\033[90m",
    "INFO": "\033[36m",
    "WARNING": "\033[33m",
    "ERROR": "\033[31m",
    "CRITICAL": "\033[1;31m",
    "TIMESTAMP": "\033[90m",
    "SCOPE": "\033[35m",
}


def stream_supports_color(stream: TextIO) -> bool:
    if os.environ.get("NO_COLOR"):
        return False
    if os.environ.get("FORCE_COLOR"):
        return True
    return bool(getattr(stream, "isatty", lambda: False)())


def colorize(value: str, color: str, enabled: bool) -> str:
    if not enabled or not color:
        return value
    return f"{color}{value}{ANSI_RESET}"


class ColoredFormatter(logging.Formatter):
    def __init__(
        self,
        use_color: bool | None = None,
        stream: TextIO | None = None,
    ) -> None:
        super().__init__()
        self.use_color = (
            stream_supports_color(stream or sys.stderr)
            if use_color is None
            else use_color
        )

    def formatTime(self, record: logging.LogRecord, datefmt: str | None = None) -> str:
        del datefmt
        return (
            datetime.fromtimestamp(record.created, tz=UTC)
            .isoformat(timespec="milliseconds")
            .replace("+00:00", "Z")
        )

    def format(self, record: logging.LogRecord) -> str:
        timestamp = colorize(
            self.formatTime(record),
            ANSI_COLORS["TIMESTAMP"],
            self.use_color,
        )
        level = colorize(
            record.levelname,
            ANSI_COLORS.get(record.levelname, ""),
            self.use_color,
        )
        scope = colorize(f"[{record.name}]", ANSI_COLORS["SCOPE"], self.use_color)
        line = f"{timestamp} {level} {scope} {record.getMessage()}"

        if record.exc_info and not record.exc_text:
            record.exc_text = self.formatException(record.exc_info)
        if record.exc_text:
            line = f"{line}\n{record.exc_text}"
        if record.stack_info:
            line = f"{line}\n{self.formatStack(record.stack_info)}"
        return line


def get_logger(
    name: str = "tdls-data",
    level: int = logging.INFO,
    use_color: bool | None = None,
) -> logging.Logger:
    logger = logging.getLogger(name)
    logger.setLevel(level)
    logger.propagate = False

    if not any(getattr(handler, "_tdls_handler", False) for handler in logger.handlers):
        handler = logging.StreamHandler()
        handler.setFormatter(ColoredFormatter(use_color=use_color, stream=handler.stream))
        handler._tdls_handler = True  # type: ignore[attr-defined]
        logger.addHandler(handler)

    return logger

import logging

from theo_dong_lich_su_data.logger import ColoredFormatter, get_logger


def make_record(
    level: int = logging.ERROR,
    message: str = "something failed",
) -> logging.LogRecord:
    record = logging.LogRecord(
        name="tdls-data",
        level=level,
        pathname=__file__,
        lineno=1,
        msg=message,
        args=(),
        exc_info=None,
    )
    record.created = 0
    return record


def test_plain_formatter_includes_timestamp_level_scope_and_message() -> None:
    output = ColoredFormatter(use_color=False).format(make_record())
    assert (
        output
        == "1970-01-01T00:00:00.000Z ERROR [tdls-data] something failed"
    )


def test_color_formatter_colorises_timestamp_level_and_scope() -> None:
    output = ColoredFormatter(use_color=True).format(make_record())
    assert "\033[90m1970-01-01T00:00:00.000Z\033[0m" in output
    assert "\033[31mERROR\033[0m" in output
    assert "\033[35m[tdls-data]\033[0m" in output
    assert "something failed" in output


def test_warning_and_info_use_distinct_colors() -> None:
    formatter = ColoredFormatter(use_color=True)
    warning = formatter.format(make_record(logging.WARNING, "careful"))
    info = formatter.format(make_record(logging.INFO, "done"))
    assert "\033[33mWARNING\033[0m" in warning
    assert "\033[36mINFO\033[0m" in info


def test_get_logger_does_not_duplicate_handlers() -> None:
    name = "tdls-data-test-no-duplicates"
    first = get_logger(name, use_color=False)
    handler_count = len(first.handlers)
    second = get_logger(name, use_color=False)
    assert first is second
    assert len(second.handlers) == handler_count
    assert second.propagate is False

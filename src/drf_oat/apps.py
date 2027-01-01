from django.apps import AppConfig


class DRFOatConfig(AppConfig):
    name = "drf_oat"
    verbose_name = "REST framework in Oat UI"

    def ready(self) -> None:
        from . import checks  # noqa: F401

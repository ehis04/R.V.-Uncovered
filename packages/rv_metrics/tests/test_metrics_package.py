def test_metrics_package_is_importable() -> None:
    import rv_metrics

    assert rv_metrics.__file__ is not None

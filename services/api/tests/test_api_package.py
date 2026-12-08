def test_api_package_is_importable() -> None:
    import rv_api

    assert rv_api.__file__ is not None

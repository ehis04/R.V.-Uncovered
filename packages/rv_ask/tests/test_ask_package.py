def test_ask_package_is_importable() -> None:
    import rv_ask

    assert rv_ask.__file__ is not None

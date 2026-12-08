def test_vision_package_is_importable() -> None:
    import rv_vision

    assert rv_vision.__file__ is not None

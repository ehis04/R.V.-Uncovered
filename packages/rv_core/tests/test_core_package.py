def test_core_package_is_importable() -> None:
    import rv_core

    assert rv_core.__file__ is not None

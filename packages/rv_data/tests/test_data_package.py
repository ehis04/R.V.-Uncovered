def test_data_package_is_importable() -> None:
    import rv_data

    assert rv_data.__file__ is not None

import pytest

from delivery_shop.cli import main


def test_the_two_routes(capsys):
    assert main(["route", "uttara", "Sadar"]) == 0
    output = capsys.readouterr().out
    assert "Fewest roads: Uttara > Mirpur > Farmgate > Motijheel > Sadarghat (113 minutes)" in output
    assert "Quickest:     Uttara > Banani > Mohakhali > Farmgate > Motijheel > Sadarghat (98 minutes)" in output


def test_an_unclear_area_gives_a_hint():
    with pytest.raises(SystemExit, match="Mohakhali, Mohammadpur, Motijheel"):
        main(["route", "Mo", "Uttara"])


def test_the_most_urgent_orders(capsys):
    main(["urgent", "2"])
    lines = capsys.readouterr().out.splitlines()
    assert [line.split()[1] for line in lines] == ["1046", "1042"]


def test_the_best_load(capsys):
    main(["load", "12"])
    assert "Total: ৳440" in capsys.readouterr().out


def test_the_network_and_the_speed(capsys):
    main(["network"])
    assert "182  in total" in capsys.readouterr().out
    main(["speed"])
    assert "4000" in capsys.readouterr().out

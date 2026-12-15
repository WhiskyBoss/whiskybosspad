
(function(){'use strict';
/* WhiskyBossPad Calculator — standard + scientific, history tape, unit converter, simulated currency. */
var UNITS=[
 {
  "category": "length",
  "name": "Millimetre",
  "symbol": "mm",
  "factor": 0.001
 },
 {
  "category": "length",
  "name": "Centimetre",
  "symbol": "cm",
  "factor": 0.01
 },
 {
  "category": "length",
  "name": "Metre",
  "symbol": "m",
  "factor": 1
 },
 {
  "category": "length",
  "name": "Kilometre",
  "symbol": "km",
  "factor": 1000
 },
 {
  "category": "length",
  "name": "Inch",
  "symbol": "in",
  "factor": 0.0254
 },
 {
  "category": "length",
  "name": "Foot",
  "symbol": "ft",
  "factor": 0.3048
 },
 {
  "category": "length",
  "name": "Yard",
  "symbol": "yd",
  "factor": 0.9144
 },
 {
  "category": "length",
  "name": "Mile",
  "symbol": "mi",
  "factor": 1609.344
 },
 {
  "category": "length",
  "name": "Nautical mile",
  "symbol": "nmi",
  "factor": 1852
 },
 {
  "category": "length",
  "name": "Light year",
  "symbol": "ly",
  "factor": 9460700000000000.0
 },
 {
  "category": "length",
  "name": "Astronomical unit",
  "symbol": "AU",
  "factor": 149600000000.0
 },
 {
  "category": "length",
  "name": "Taiwanese foot (尺)",
  "symbol": "尺",
  "factor": 0.30303
 },
 {
  "category": "length",
  "name": "Taiwanese inch (寸)",
  "symbol": "寸",
  "factor": 0.030303
 },
 {
  "category": "mass",
  "name": "Milligram",
  "symbol": "mg",
  "factor": 1e-06
 },
 {
  "category": "mass",
  "name": "Gram",
  "symbol": "g",
  "factor": 0.001
 },
 {
  "category": "mass",
  "name": "Kilogram",
  "symbol": "kg",
  "factor": 1
 },
 {
  "category": "mass",
  "name": "Tonne",
  "symbol": "t",
  "factor": 1000
 },
 {
  "category": "mass",
  "name": "Ounce",
  "symbol": "oz",
  "factor": 0.0283495
 },
 {
  "category": "mass",
  "name": "Pound",
  "symbol": "lb",
  "factor": 0.453592
 },
 {
  "category": "mass",
  "name": "Stone",
  "symbol": "st",
  "factor": 6.35029
 },
 {
  "category": "mass",
  "name": "Taiwanese catty (台斤)",
  "symbol": "台斤",
  "factor": 0.6
 },
 {
  "category": "mass",
  "name": "Taiwanese tael (台兩)",
  "symbol": "台兩",
  "factor": 0.0375
 },
 {
  "category": "mass",
  "name": "Carat",
  "symbol": "ct",
  "factor": 0.0002
 },
 {
  "category": "area",
  "name": "Square metre",
  "symbol": "m²",
  "factor": 1
 },
 {
  "category": "area",
  "name": "Square kilometre",
  "symbol": "km²",
  "factor": 1000000.0
 },
 {
  "category": "area",
  "name": "Hectare",
  "symbol": "ha",
  "factor": 10000.0
 },
 {
  "category": "area",
  "name": "Acre",
  "symbol": "ac",
  "factor": 4046.86
 },
 {
  "category": "area",
  "name": "Square foot",
  "symbol": "ft²",
  "factor": 0.092903
 },
 {
  "category": "area",
  "name": "Ping (坪)",
  "symbol": "坪",
  "factor": 3.30579
 },
 {
  "category": "area",
  "name": "Fen (分)",
  "symbol": "分",
  "factor": 969.917
 },
 {
  "category": "area",
  "name": "Jia (甲)",
  "symbol": "甲",
  "factor": 9699.17
 },
 {
  "category": "volume",
  "name": "Millilitre",
  "symbol": "mL",
  "factor": 0.001
 },
 {
  "category": "volume",
  "name": "Litre",
  "symbol": "L",
  "factor": 1
 },
 {
  "category": "volume",
  "name": "Cubic metre",
  "symbol": "m³",
  "factor": 1000
 },
 {
  "category": "volume",
  "name": "US gallon",
  "symbol": "gal",
  "factor": 3.78541
 },
 {
  "category": "volume",
  "name": "US cup",
  "symbol": "cup",
  "factor": 0.236588
 },
 {
  "category": "volume",
  "name": "Tablespoon",
  "symbol": "tbsp",
  "factor": 0.0147868
 },
 {
  "category": "volume",
  "name": "Teaspoon",
  "symbol": "tsp",
  "factor": 0.00492892
 },
 {
  "category": "volume",
  "name": "Fluid ounce",
  "symbol": "fl oz",
  "factor": 0.0295735
 },
 {
  "category": "volume",
  "name": "Pint",
  "symbol": "pt",
  "factor": 0.473176
 },
 {
  "category": "time",
  "name": "Second",
  "symbol": "s",
  "factor": 1
 },
 {
  "category": "time",
  "name": "Minute",
  "symbol": "min",
  "factor": 60
 },
 {
  "category": "time",
  "name": "Hour",
  "symbol": "h",
  "factor": 3600
 },
 {
  "category": "time",
  "name": "Day",
  "symbol": "d",
  "factor": 86400
 },
 {
  "category": "time",
  "name": "Week",
  "symbol": "wk",
  "factor": 604800
 },
 {
  "category": "time",
  "name": "Year",
  "symbol": "yr",
  "factor": 31557600
 },
 {
  "category": "time",
  "name": "Millisecond",
  "symbol": "ms",
  "factor": 0.001
 },
 {
  "category": "speed",
  "name": "Metre per second",
  "symbol": "m/s",
  "factor": 1
 },
 {
  "category": "speed",
  "name": "Kilometre per hour",
  "symbol": "km/h",
  "factor": 0.277778
 },
 {
  "category": "speed",
  "name": "Mile per hour",
  "symbol": "mph",
  "factor": 0.44704
 },
 {
  "category": "speed",
  "name": "Knot",
  "symbol": "kn",
  "factor": 0.514444
 },
 {
  "category": "speed",
  "name": "Mach (sea level)",
  "symbol": "Ma",
  "factor": 340.29
 },
 {
  "category": "data",
  "name": "Byte",
  "symbol": "B",
  "factor": 1
 },
 {
  "category": "data",
  "name": "Kilobyte",
  "symbol": "KB",
  "factor": 1000
 },
 {
  "category": "data",
  "name": "Megabyte",
  "symbol": "MB",
  "factor": 1000000.0
 },
 {
  "category": "data",
  "name": "Gigabyte",
  "symbol": "GB",
  "factor": 1000000000.0
 },
 {
  "category": "data",
  "name": "Terabyte",
  "symbol": "TB",
  "factor": 1000000000000.0
 },
 {
  "category": "data",
  "name": "Kibibyte",
  "symbol": "KiB",
  "factor": 1024
 },
 {
  "category": "data",
  "name": "Mebibyte",
  "symbol": "MiB",
  "factor": 1048576
 },
 {
  "category": "data",
  "name": "Gibibyte",
  "symbol": "GiB",
  "factor": 1073741824
 },
 {
  "category": "data",
  "name": "Bit",
  "symbol": "bit",
  "factor": 0.125
 },
 {
  "category": "pressure",
  "name": "Pascal",
  "symbol": "Pa",
  "factor": 1
 },
 {
  "category": "pressure",
  "name": "Kilopascal",
  "symbol": "kPa",
  "factor": 1000
 },
 {
  "category": "pressure",
  "name": "Bar",
  "symbol": "bar",
  "factor": 100000
 },
 {
  "category": "pressure",
  "name": "Atmosphere",
  "symbol": "atm",
  "factor": 101325
 },
 {
  "category": "pressure",
  "name": "PSI",
  "symbol": "psi",
  "factor": 6894.76
 },
 {
  "category": "pressure",
  "name": "mmHg",
  "symbol": "mmHg",
  "factor": 133.322
 },
 {
  "category": "energy",
  "name": "Joule",
  "symbol": "J",
  "factor": 1
 },
 {
  "category": "energy",
  "name": "Kilojoule",
  "symbol": "kJ",
  "factor": 1000
 },
 {
  "category": "energy",
  "name": "Calorie",
  "symbol": "cal",
  "factor": 4.184
 },
 {
  "category": "energy",
  "name": "Kilocalorie",
  "symbol": "kcal",
  "factor": 4184
 },
 {
  "category": "energy",
  "name": "Kilowatt-hour",
  "symbol": "kWh",
  "factor": 3600000.0
 },
 {
  "category": "energy",
  "name": "BTU",
  "symbol": "BTU",
  "factor": 1055.06
 },
 {
  "category": "angle",
  "name": "Degree",
  "symbol": "deg",
  "factor": 1
 },
 {
  "category": "angle",
  "name": "Radian",
  "symbol": "rad",
  "factor": 57.2957795
 },
 {
  "category": "angle",
  "name": "Gradian",
  "symbol": "gon",
  "factor": 0.9
 },
 {
  "category": "angle",
  "name": "Arcminute",
  "symbol": "arcmin",
  "factor": 0.016666666666666666
 },
 {
  "category": "angle",
  "name": "Arcsecond",
  "symbol": "arcsec",
  "factor": 0.0002777777777777778
 },
 {
  "category": "angle",
  "name": "Revolution",
  "symbol": "rev",
  "factor": 360
 },
 {
  "category": "power",
  "name": "Watt",
  "symbol": "W",
  "factor": 1
 },
 {
  "category": "power",
  "name": "Kilowatt",
  "symbol": "kW",
  "factor": 1000
 },
 {
  "category": "power",
  "name": "Horsepower",
  "symbol": "hp",
  "factor": 745.7
 },
 {
  "category": "power",
  "name": "BTU per hour",
  "symbol": "BTU/h",
  "factor": 0.293071
 },
 {
  "category": "frequency",
  "name": "Hertz",
  "symbol": "Hz",
  "factor": 1
 },
 {
  "category": "frequency",
  "name": "Kilohertz",
  "symbol": "kHz",
  "factor": 1000
 },
 {
  "category": "frequency",
  "name": "Megahertz",
  "symbol": "MHz",
  "factor": 1000000.0
 },
 {
  "category": "frequency",
  "name": "Gigahertz",
  "symbol": "GHz",
  "factor": 1000000000.0
 },
 {
  "category": "frequency",
  "name": "RPM",
  "symbol": "rpm",
  "factor": 0.016666666666666666
 },
 {
  "category": "force",
  "name": "Newton",
  "symbol": "N",
  "factor": 1
 },
 {
  "category": "force",
  "name": "Kilonewton",
  "symbol": "kN",
  "factor": 1000
 },
 {
  "category": "force",
  "name": "Pound-force",
  "symbol": "lbf",
  "factor": 4.44822
 },
 {
  "category": "force",
  "name": "Kilogram-force",
  "symbol": "kgf",
  "factor": 9.80665
 },
 {
  "category": "force",
  "name": "Dyne",
  "symbol": "dyn",
  "factor": 1e-05
 },
 {
  "category": "voltage",
  "name": "Volt",
  "symbol": "V",
  "factor": 1
 },
 {
  "category": "voltage",
  "name": "Millivolt",
  "symbol": "mV",
  "factor": 0.001
 },
 {
  "category": "voltage",
  "name": "Kilovolt",
  "symbol": "kV",
  "factor": 1000
 },
 {
  "category": "current",
  "name": "Ampere",
  "symbol": "A",
  "factor": 1
 },
 {
  "category": "current",
  "name": "Milliampere",
  "symbol": "mA",
  "factor": 0.001
 },
 {
  "category": "resistance",
  "name": "Ohm",
  "symbol": "Ω",
  "factor": 1
 },
 {
  "category": "resistance",
  "name": "Kiloohm",
  "symbol": "kΩ",
  "factor": 1000
 },
 {
  "category": "resistance",
  "name": "Megaohm",
  "symbol": "MΩ",
  "factor": 1000000.0
 },
 {
  "category": "illuminance",
  "name": "Lux",
  "symbol": "lx",
  "factor": 1
 },
 {
  "category": "illuminance",
  "name": "Foot-candle",
  "symbol": "fc",
  "factor": 10.7639
 },
 {
  "category": "signal",
  "name": "Decibel-milliwatt",
  "symbol": "dBm",
  "factor": 1
 },
 {
  "category": "acceleration",
  "name": "Metre per second squared",
  "symbol": "m/s²",
  "factor": 1
 },
 {
  "category": "acceleration",
  "name": "Standard gravity",
  "symbol": "g₀",
  "factor": 9.80665
 },
 {
  "category": "acceleration",
  "name": "Gal",
  "symbol": "Gal",
  "factor": 0.01
 },
 {
  "category": "density",
  "name": "Kilogram per cubic metre",
  "symbol": "kg/m³",
  "factor": 1
 },
 {
  "category": "density",
  "name": "Gram per cubic centimetre",
  "symbol": "g/cm³",
  "factor": 1000
 },
 {
  "category": "density",
  "name": "Pound per cubic foot",
  "symbol": "lb/ft³",
  "factor": 16.0185
 },
 {
  "category": "torque",
  "name": "Newton metre",
  "symbol": "N·m",
  "factor": 1
 },
 {
  "category": "torque",
  "name": "Pound-foot",
  "symbol": "lb·ft",
  "factor": 1.35582
 },
 {
  "category": "torque",
  "name": "Kilogram-force metre",
  "symbol": "kgf·m",
  "factor": 9.80665
 },
 {
  "category": "fuel",
  "name": "Litres per 100 km",
  "symbol": "L/100km",
  "factor": 1
 },
 {
  "category": "volume",
  "name": "Cubic centimetre",
  "symbol": "cm³",
  "factor": 0.001
 },
 {
  "category": "volume",
  "name": "Cubic inch",
  "symbol": "in³",
  "factor": 0.0163871
 },
 {
  "category": "volume",
  "name": "Cubic foot",
  "symbol": "ft³",
  "factor": 28.3168
 },
 {
  "category": "volume",
  "name": "Oil barrel",
  "symbol": "bbl",
  "factor": 158.987
 },
 {
  "category": "volume",
  "name": "Taiwanese dou (斗)",
  "symbol": "斗",
  "factor": 10
 },
 {
  "category": "volume",
  "name": "Sheng (升)",
  "symbol": "升",
  "factor": 1
 },
 {
  "category": "mass",
  "name": "Jin (市斤)",
  "symbol": "市斤",
  "factor": 0.5
 },
 {
  "category": "mass",
  "name": "Liang (市兩)",
  "symbol": "市兩",
  "factor": 0.05
 },
 {
  "category": "mass",
  "name": "Qian (錢)",
  "symbol": "錢",
  "factor": 0.00375
 },
 {
  "category": "mass",
  "name": "Fen weight (分)",
  "symbol": "分重",
  "factor": 0.000375
 },
 {
  "category": "area",
  "name": "Mu (畝)",
  "symbol": "畝",
  "factor": 666.667
 },
 {
  "category": "area",
  "name": "Qing (頃)",
  "symbol": "頃",
  "factor": 66666.7
 },
 {
  "category": "area",
  "name": "Square chi (平方尺)",
  "symbol": "平方尺",
  "factor": 0.091827
 },
 {
  "category": "length",
  "name": "Li (里)",
  "symbol": "里",
  "factor": 500
 },
 {
  "category": "length",
  "name": "Zhang (丈)",
  "symbol": "丈",
  "factor": 3.0303
 },
 {
  "category": "length",
  "name": "Bu (步)",
  "symbol": "步",
  "factor": 1.51515
 },
 {
  "category": "length",
  "name": "Fen length (分)",
  "symbol": "分長",
  "factor": 0.00303
 }
];
var CURRENCIES=[
 {
  "code": "TWD",
  "name": "New Taiwan Dollar",
  "twdPerUnit": 1
 },
 {
  "code": "USD",
  "name": "US Dollar",
  "twdPerUnit": 32.5
 },
 {
  "code": "EUR",
  "name": "Euro",
  "twdPerUnit": 35.2
 },
 {
  "code": "JPY",
  "name": "Japanese Yen",
  "twdPerUnit": 0.21
 },
 {
  "code": "GBP",
  "name": "British Pound",
  "twdPerUnit": 41.3
 },
 {
  "code": "AUD",
  "name": "Australian Dollar",
  "twdPerUnit": 21.4
 },
 {
  "code": "CAD",
  "name": "Canadian Dollar",
  "twdPerUnit": 23.8
 },
 {
  "code": "CHF",
  "name": "Swiss Franc",
  "twdPerUnit": 36.9
 },
 {
  "code": "CNY",
  "name": "Chinese Yuan",
  "twdPerUnit": 4.48
 },
 {
  "code": "HKD",
  "name": "Hong Kong Dollar",
  "twdPerUnit": 4.16
 },
 {
  "code": "SGD",
  "name": "Singapore Dollar",
  "twdPerUnit": 24.2
 },
 {
  "code": "KRW",
  "name": "South Korean Won",
  "twdPerUnit": 0.0235
 },
 {
  "code": "THB",
  "name": "Thai Baht",
  "twdPerUnit": 0.92
 },
 {
  "code": "VND",
  "name": "Vietnamese Dong",
  "twdPerUnit": 0.00128
 },
 {
  "code": "PHP",
  "name": "Philippine Peso",
  "twdPerUnit": 0.56
 },
 {
  "code": "IDR",
  "name": "Indonesian Rupiah",
  "twdPerUnit": 0.002
 },
 {
  "code": "MYR",
  "name": "Malaysian Ringgit",
  "twdPerUnit": 6.9
 },
 {
  "code": "INR",
  "name": "Indian Rupee",
  "twdPerUnit": 0.39
 },
 {
  "code": "NZD",
  "name": "New Zealand Dollar",
  "twdPerUnit": 19.6
 },
 {
  "code": "SEK",
  "name": "Swedish Krona",
  "twdPerUnit": 3.1
 },
 {
  "code": "NOK",
  "name": "Norwegian Krone",
  "twdPerUnit": 3.0
 },
 {
  "code": "DKK",
  "name": "Danish Krone",
  "twdPerUnit": 4.72
 },
 {
  "code": "PLN",
  "name": "Polish Zloty",
  "twdPerUnit": 8.2
 },
 {
  "code": "CZK",
  "name": "Czech Koruna",
  "twdPerUnit": 1.4
 },
 {
  "code": "ZAR",
  "name": "South African Rand",
  "twdPerUnit": 1.78
 },
 {
  "code": "MXN",
  "name": "Mexican Peso",
  "twdPerUnit": 1.9
 },
 {
  "code": "BRL",
  "name": "Brazilian Real",
  "twdPerUnit": 6.4
 },
 {
  "code": "AED",
  "name": "UAE Dirham",
  "twdPerUnit": 8.85
 },
 {
  "code": "SAR",
  "name": "Saudi Riyal",
  "twdPerUnit": 8.66
 },
 {
  "code": "TRY",
  "name": "Turkish Lira",
  "twdPerUnit": 0.95
 },
 {
  "code": "NPR",
  "name": "Nepalese Rupee",
  "twdPerUnit": 0.24
 },
 {
  "code": "LKR",
  "name": "Sri Lankan Rupee",
  "twdPerUnit": 0.11
 },
 {
  "code": "MMK",
  "name": "Myanmar Kyat",
  "twdPerUnit": 0.015
 },
 {
  "code": "KHR",
  "name": "Cambodian Riel",
  "twdPerUnit": 0.0079
 },
 {
  "code": "LAK",
  "name": "Lao Kip",
  "twdPerUnit": 0.0015
 },
 {
  "code": "BND",
  "name": "Brunei Dollar",
  "twdPerUnit": 24.2
 },
 {
  "code": "MOP",
  "name": "Macanese Pataca",
  "twdPerUnit": 4.03
 },
 {
  "code": "MNT",
  "name": "Mongolian Tugrik",
  "twdPerUnit": 0.0095
 },
 {
  "code": "KZT",
  "name": "Kazakhstani Tenge",
  "twdPerUnit": 0.065
 },
 {
  "code": "UZS",
  "name": "Uzbekistani Som",
  "twdPerUnit": 0.0025
 },
 {
  "code": "GEL",
  "name": "Georgian Lari",
  "twdPerUnit": 12.1
 },
 {
  "code": "AMD",
  "name": "Armenian Dram",
  "twdPerUnit": 0.084
 },
 {
  "code": "AZN",
  "name": "Azerbaijani Manat",
  "twdPerUnit": 19.1
 },
 {
  "code": "QAR",
  "name": "Qatari Riyal",
  "twdPerUnit": 8.93
 },
 {
  "code": "KWD",
  "name": "Kuwaiti Dinar",
  "twdPerUnit": 105.8
 },
 {
  "code": "BHD",
  "name": "Bahraini Dinar",
  "twdPerUnit": 86.2
 },
 {
  "code": "OMR",
  "name": "Omani Rial",
  "twdPerUnit": 84.4
 },
 {
  "code": "JOD",
  "name": "Jordanian Dinar",
  "twdPerUnit": 45.8
 },
 {
  "code": "ILS",
  "name": "Israeli Shekel",
  "twdPerUnit": 9.7
 },
 {
  "code": "EGP",
  "name": "Egyptian Pound",
  "twdPerUnit": 0.67
 },
 {
  "code": "NGN",
  "name": "Nigerian Naira",
  "twdPerUnit": 0.021
 },
 {
  "code": "KES",
  "name": "Kenyan Shilling",
  "twdPerUnit": 0.25
 },
 {
  "code": "GHS",
  "name": "Ghanaian Cedi",
  "twdPerUnit": 2.6
 },
 {
  "code": "MAD",
  "name": "Moroccan Dirham",
  "twdPerUnit": 3.24
 },
 {
  "code": "TND",
  "name": "Tunisian Dinar",
  "twdPerUnit": 10.3
 },
 {
  "code": "ISK",
  "name": "Icelandic Krona",
  "twdPerUnit": 0.23
 },
 {
  "code": "HRK",
  "name": "Croatian Kuna (legacy)",
  "twdPerUnit": 4.67
 },
 {
  "code": "RON",
  "name": "Romanian Leu",
  "twdPerUnit": 7.07
 },
 {
  "code": "BGN",
  "name": "Bulgarian Lev",
  "twdPerUnit": 18.0
 },
 {
  "code": "RSD",
  "name": "Serbian Dinar",
  "twdPerUnit": 0.3
 },
 {
  "code": "UAH",
  "name": "Ukrainian Hryvnia",
  "twdPerUnit": 0.78
 },
 {
  "code": "RUB",
  "name": "Russian Ruble",
  "twdPerUnit": 0.36
 },
 {
  "code": "CLP",
  "name": "Chilean Peso",
  "twdPerUnit": 0.034
 },
 {
  "code": "COP",
  "name": "Colombian Peso",
  "twdPerUnit": 0.0078
 },
 {
  "code": "PEN",
  "name": "Peruvian Sol",
  "twdPerUnit": 8.7
 },
 {
  "code": "ARS",
  "name": "Argentine Peso",
  "twdPerUnit": 0.032
 },
 {
  "code": "UYU",
  "name": "Uruguayan Peso",
  "twdPerUnit": 0.79
 },
 {
  "code": "FJD",
  "name": "Fijian Dollar",
  "twdPerUnit": 14.4
 },
 {
  "code": "PGK",
  "name": "Papua New Guinea Kina",
  "twdPerUnit": 7.9
 },
 {
  "code": "XPF",
  "name": "CFP Franc",
  "twdPerUnit": 0.295
 }
];
var CONSTANTS=[
 {
  "name": "Pi",
  "symbol": "π",
  "value": 3.141592653589793,
  "unit": ""
 },
 {
  "name": "Euler number",
  "symbol": "e",
  "value": 2.718281828459045,
  "unit": ""
 },
 {
  "name": "Golden ratio",
  "symbol": "φ",
  "value": 1.618033988749895,
  "unit": ""
 },
 {
  "name": "Speed of light",
  "symbol": "c",
  "value": 299792458,
  "unit": "m/s"
 },
 {
  "name": "Planck constant",
  "symbol": "h",
  "value": 6.62607015e-34,
  "unit": "J·s"
 },
 {
  "name": "Gravitational constant",
  "symbol": "G",
  "value": 6.6743e-11,
  "unit": "m³/kg·s²"
 },
 {
  "name": "Avogadro number",
  "symbol": "NA",
  "value": 6.02214076e+23,
  "unit": "/mol"
 },
 {
  "name": "Boltzmann constant",
  "symbol": "k",
  "value": 1.380649e-23,
  "unit": "J/K"
 },
 {
  "name": "Elementary charge",
  "symbol": "e₀",
  "value": 1.602176634e-19,
  "unit": "C"
 },
 {
  "name": "Earth gravity",
  "symbol": "g",
  "value": 9.80665,
  "unit": "m/s²"
 },
 {
  "name": "Earth radius",
  "symbol": "R⊕",
  "value": 6371000,
  "unit": "m"
 },
 {
  "name": "Earth mass",
  "symbol": "M⊕",
  "value": 5.972e+24,
  "unit": "kg"
 },
 {
  "name": "Sun mass",
  "symbol": "M☉",
  "value": 1.989e+30,
  "unit": "kg"
 },
 {
  "name": "Astronomical unit",
  "symbol": "AU",
  "value": 149600000000.0,
  "unit": "m"
 },
 {
  "name": "Gas constant",
  "symbol": "R",
  "value": 8.314462618,
  "unit": "J/mol·K"
 },
 {
  "name": "Fine-structure constant",
  "symbol": "α",
  "value": 0.0072973525693,
  "unit": ""
 },
 {
  "name": "Electron mass",
  "symbol": "mₑ",
  "value": 9.1093837e-31,
  "unit": "kg"
 },
 {
  "name": "Proton mass",
  "symbol": "mₚ",
  "value": 1.6726219e-27,
  "unit": "kg"
 },
 {
  "name": "Speed of sound (20°C)",
  "symbol": "vₛ",
  "value": 343,
  "unit": "m/s"
 },
 {
  "name": "Water density",
  "symbol": "ρ",
  "value": 1000,
  "unit": "kg/m³"
 },
 {
  "name": "Atmospheric pressure",
  "symbol": "p₀",
  "value": 101325,
  "unit": "Pa"
 },
 {
  "name": "Reduced Planck constant",
  "symbol": "ħ",
  "value": 1.054571817e-34,
  "unit": "J·s"
 },
 {
  "name": "Vacuum permeability",
  "symbol": "μ₀",
  "value": 1.25663706212e-06,
  "unit": "H/m"
 },
 {
  "name": "Vacuum permittivity",
  "symbol": "ε₀",
  "value": 8.8541878128e-12,
  "unit": "F/m"
 },
 {
  "name": "Coulomb constant",
  "symbol": "kₑ",
  "value": 8987551792.3,
  "unit": "N·m²/C²"
 },
 {
  "name": "Stefan-Boltzmann constant",
  "symbol": "σ",
  "value": 5.670374419e-08,
  "unit": "W/m²·K⁴"
 },
 {
  "name": "Wien constant",
  "symbol": "b",
  "value": 0.002897771955,
  "unit": "m·K"
 },
 {
  "name": "Rydberg constant",
  "symbol": "R∞",
  "value": 10973731.568,
  "unit": "/m"
 },
 {
  "name": "Bohr radius",
  "symbol": "a₀",
  "value": 5.29177210903e-11,
  "unit": "m"
 },
 {
  "name": "Neutron mass",
  "symbol": "mₙ",
  "value": 1.67492749804e-27,
  "unit": "kg"
 },
 {
  "name": "Atomic mass unit",
  "symbol": "u",
  "value": 1.6605390666e-27,
  "unit": "kg"
 },
 {
  "name": "Faraday constant",
  "symbol": "F",
  "value": 96485.33212,
  "unit": "C/mol"
 },
 {
  "name": "Molar volume (STP)",
  "symbol": "Vₘ",
  "value": 22.414,
  "unit": "L/mol"
 },
 {
  "name": "Earth circumference",
  "symbol": "C⊕",
  "value": 40075017,
  "unit": "m"
 },
 {
  "name": "Moon distance",
  "symbol": "d☽",
  "value": 384400000,
  "unit": "m"
 },
 {
  "name": "Light year",
  "symbol": "ly",
  "value": 9460730472580800.0,
  "unit": "m"
 },
 {
  "name": "Parsec",
  "symbol": "pc",
  "value": 3.08567758149137e+16,
  "unit": "m"
 },
 {
  "name": "Hubble constant",
  "symbol": "H₀",
  "value": 70,
  "unit": "km/s/Mpc"
 },
 {
  "name": "Solar luminosity",
  "symbol": "L☉",
  "value": 3.828e+26,
  "unit": "W"
 },
 {
  "name": "Solar radius",
  "symbol": "R☉",
  "value": 695700000.0,
  "unit": "m"
 },
 {
  "name": "Jupiter mass",
  "symbol": "M♃",
  "value": 1.898e+27,
  "unit": "kg"
 },
 {
  "name": "Water specific heat",
  "symbol": "cₚ",
  "value": 4184,
  "unit": "J/kg·K"
 },
 {
  "name": "Ice latent heat",
  "symbol": "L_f",
  "value": 334000,
  "unit": "J/kg"
 },
 {
  "name": "Steam latent heat",
  "symbol": "L_v",
  "value": 2260000,
  "unit": "J/kg"
 },
 {
  "name": "Air density (STP)",
  "symbol": "ρ_air",
  "value": 1.225,
  "unit": "kg/m³"
 },
 {
  "name": "Copper resistivity",
  "symbol": "ρ_Cu",
  "value": 1.68e-08,
  "unit": "Ω·m"
 },
 {
  "name": "Silver resistivity",
  "symbol": "ρ_Ag",
  "value": 1.59e-08,
  "unit": "Ω·m"
 },
 {
  "name": "Diamond refractive index",
  "symbol": "n_dia",
  "value": 2.417,
  "unit": ""
 },
 {
  "name": "Water refractive index",
  "symbol": "n_water",
  "value": 1.333,
  "unit": ""
 },
 {
  "name": "Glass refractive index",
  "symbol": "n_glass",
  "value": 1.52,
  "unit": ""
 },
 {
  "name": "Mach 1 at sea level",
  "symbol": "Ma1",
  "value": 1225,
  "unit": "km/h"
 }
];
var FORMULAS=[
 {
  "name": "Circle area",
  "formula": "π·r²",
  "vars": "r",
  "note": "Radius r"
 },
 {
  "name": "Circle circumference",
  "formula": "2·π·r",
  "vars": "r",
  "note": ""
 },
 {
  "name": "Sphere volume",
  "formula": "4/3·π·r³",
  "vars": "r",
  "note": ""
 },
 {
  "name": "Triangle area",
  "formula": "b·h/2",
  "vars": "b,h",
  "note": "Base and height"
 },
 {
  "name": "Pythagoras",
  "formula": "√(a²+b²)",
  "vars": "a,b",
  "note": "Hypotenuse"
 },
 {
  "name": "Quadratic roots",
  "formula": "(−b±√(b²−4ac))/2a",
  "vars": "a,b,c",
  "note": ""
 },
 {
  "name": "Simple interest",
  "formula": "P·r·t",
  "vars": "P,r,t",
  "note": "r as decimal"
 },
 {
  "name": "Compound interest",
  "formula": "P·(1+r/n)^(n·t)",
  "vars": "P,r,n,t",
  "note": ""
 },
 {
  "name": "BMI",
  "formula": "kg/m²",
  "vars": "kg,m",
  "note": "Body mass index"
 },
 {
  "name": "Speed",
  "formula": "distance/time",
  "vars": "d,t",
  "note": ""
 },
 {
  "name": "Density",
  "formula": "mass/volume",
  "vars": "m,V",
  "note": ""
 },
 {
  "name": "Force",
  "formula": "m·a",
  "vars": "m,a",
  "note": "Newton second law"
 },
 {
  "name": "Kinetic energy",
  "formula": "½·m·v²",
  "vars": "m,v",
  "note": ""
 },
 {
  "name": "Potential energy",
  "formula": "m·g·h",
  "vars": "m,h",
  "note": "g≈9.81"
 },
 {
  "name": "Ohm law",
  "formula": "V=I·R",
  "vars": "I,R",
  "note": ""
 },
 {
  "name": "Power (electric)",
  "formula": "V·I",
  "vars": "V,I",
  "note": "Watts"
 },
 {
  "name": "Cylinder volume",
  "formula": "π·r²·h",
  "vars": "r,h",
  "note": ""
 },
 {
  "name": "Cone volume",
  "formula": "π·r²·h/3",
  "vars": "r,h",
  "note": ""
 },
 {
  "name": "Trapezoid area",
  "formula": "(a+b)·h/2",
  "vars": "a,b,h",
  "note": ""
 },
 {
  "name": "Slope",
  "formula": "(y₂−y₁)/(x₂−x₁)",
  "vars": "x1,y1,x2,y2",
  "note": ""
 },
 {
  "name": "Distance between points",
  "formula": "√((x₂−x₁)²+(y₂−y₁)²)",
  "vars": "x1,y1,x2,y2",
  "note": ""
 },
 {
  "name": "Percent change",
  "formula": "(new−old)/old×100%",
  "vars": "old,new",
  "note": ""
 },
 {
  "name": "Tip split",
  "formula": "bill·(1+tip%)/people",
  "vars": "bill,tip,people",
  "note": ""
 },
 {
  "name": "Loan payment",
  "formula": "P·r/(1−(1+r)^−n)",
  "vars": "P,r,n",
  "note": "Monthly r, n months"
 },
 {
  "name": "Fahrenheit to Celsius",
  "formula": "(°F−32)·5/9",
  "vars": "F",
  "note": ""
 },
 {
  "name": "Celsius to Fahrenheit",
  "formula": "°C·9/5+32",
  "vars": "C",
  "note": ""
 },
 {
  "name": "Wavelength",
  "formula": "c/f",
  "vars": "f",
  "note": "c = speed of light"
 },
 {
  "name": "Frequency",
  "formula": "1/T",
  "vars": "T",
  "note": "Period T"
 },
 {
  "name": "Momentum",
  "formula": "m·v",
  "vars": "m,v",
  "note": ""
 },
 {
  "name": "Work",
  "formula": "F·d",
  "vars": "F,d",
  "note": "Joules"
 },
 {
  "name": "Rectangle area",
  "formula": "l·w",
  "vars": "l,w",
  "note": ""
 },
 {
  "name": "Rectangle perimeter",
  "formula": "2(l+w)",
  "vars": "l,w",
  "note": ""
 },
 {
  "name": "Parallelogram area",
  "formula": "b·h",
  "vars": "b,h",
  "note": ""
 },
 {
  "name": "Rhombus area",
  "formula": "d₁·d₂/2",
  "vars": "d1,d2",
  "note": "Diagonals"
 },
 {
  "name": "Regular polygon area",
  "formula": "n·s²/(4·tan(π/n))",
  "vars": "n,s",
  "note": ""
 },
 {
  "name": "Ellipse area",
  "formula": "π·a·b",
  "vars": "a,b",
  "note": "Semi-axes"
 },
 {
  "name": "Sector area",
  "formula": "θ/2·r²",
  "vars": "theta,r",
  "note": "θ in radians"
 },
 {
  "name": "Arc length",
  "formula": "r·θ",
  "vars": "r,theta",
  "note": "θ in radians"
 },
 {
  "name": "Cube volume",
  "formula": "s³",
  "vars": "s",
  "note": ""
 },
 {
  "name": "Cuboid volume",
  "formula": "l·w·h",
  "vars": "l,w,h",
  "note": ""
 },
 {
  "name": "Sphere surface",
  "formula": "4·π·r²",
  "vars": "r",
  "note": ""
 },
 {
  "name": "Cylinder surface",
  "formula": "2·π·r(r+h)",
  "vars": "r,h",
  "note": ""
 },
 {
  "name": "Pyramid volume",
  "formula": "B·h/3",
  "vars": "B,h",
  "note": "Base area B"
 },
 {
  "name": "Prism volume",
  "formula": "B·h",
  "vars": "B,h",
  "note": ""
 },
 {
  "name": "Heron formula",
  "formula": "√(s(s−a)(s−b)(s−c))",
  "vars": "a,b,c",
  "note": "s = semiperimeter"
 },
 {
  "name": "Law of cosines",
  "formula": "c²=a²+b²−2ab·cos C",
  "vars": "a,b,C",
  "note": ""
 },
 {
  "name": "Law of sines",
  "formula": "a/sin A = b/sin B",
  "vars": "a,A,b",
  "note": ""
 },
 {
  "name": "Arithmetic series",
  "formula": "n(a₁+aₙ)/2",
  "vars": "n,a1,an",
  "note": ""
 },
 {
  "name": "Geometric series",
  "formula": "a₁(1−rⁿ)/(1−r)",
  "vars": "a1,r,n",
  "note": ""
 },
 {
  "name": "Binomial coefficient",
  "formula": "n!/(k!(n−k)!)",
  "vars": "n,k",
  "note": ""
 },
 {
  "name": "Permutations",
  "formula": "n!/(n−k)!",
  "vars": "n,k",
  "note": ""
 },
 {
  "name": "Mean",
  "formula": "Σx/n",
  "vars": "x,n",
  "note": ""
 },
 {
  "name": "Variance",
  "formula": "Σ(x−μ)²/n",
  "vars": "x,mu,n",
  "note": ""
 },
 {
  "name": "Standard deviation",
  "formula": "√variance",
  "vars": "var",
  "note": ""
 },
 {
  "name": "Z-score",
  "formula": "(x−μ)/σ",
  "vars": "x,mu,sigma",
  "note": ""
 },
 {
  "name": "Correlation",
  "formula": "cov(x,y)/(σx·σy)",
  "vars": "x,y",
  "note": ""
 },
 {
  "name": "Linear regression slope",
  "formula": "Σ(x−x̄)(y−ȳ)/Σ(x−x̄)²",
  "vars": "x,y",
  "note": ""
 },
 {
  "name": "Exponential growth",
  "formula": "P·e^(r·t)",
  "vars": "P,r,t",
  "note": ""
 },
 {
  "name": "Half-life decay",
  "formula": "N₀·(½)^(t/T)",
  "vars": "N0,t,T",
  "note": ""
 },
 {
  "name": "Log change of base",
  "formula": "log_b(x)=ln x/ln b",
  "vars": "x,b",
  "note": ""
 },
 {
  "name": "Derivative power rule",
  "formula": "d/dx xⁿ = n·xⁿ⁻¹",
  "vars": "n",
  "note": ""
 },
 {
  "name": "Integral power rule",
  "formula": "∫xⁿdx = xⁿ⁺¹/(n+1)+C",
  "vars": "n",
  "note": ""
 },
 {
  "name": "Velocity (uniform accel)",
  "formula": "v=u+a·t",
  "vars": "u,a,t",
  "note": ""
 },
 {
  "name": "Displacement",
  "formula": "s=u·t+½a·t²",
  "vars": "u,a,t",
  "note": ""
 },
 {
  "name": "Centripetal force",
  "formula": "m·v²/r",
  "vars": "m,v,r",
  "note": ""
 },
 {
  "name": "Gravitation",
  "formula": "G·m₁·m₂/r²",
  "vars": "m1,m2,r",
  "note": ""
 },
 {
  "name": "Escape velocity",
  "formula": "√(2GM/r)",
  "vars": "M,r",
  "note": ""
 },
 {
  "name": "Orbital period",
  "formula": "2π√(r³/GM)",
  "vars": "r,M",
  "note": ""
 },
 {
  "name": "Pendulum period",
  "formula": "2π√(L/g)",
  "vars": "L",
  "note": "Small angles"
 },
 {
  "name": "Spring period",
  "formula": "2π√(m/k)",
  "vars": "m,k",
  "note": ""
 },
 {
  "name": "Wave speed",
  "formula": "v=f·λ",
  "vars": "f,lambda",
  "note": ""
 },
 {
  "name": "Snell law",
  "formula": "n₁·sinθ₁=n₂·sinθ₂",
  "vars": "n1,theta1,n2",
  "note": ""
 },
 {
  "name": "Lens equation",
  "formula": "1/f=1/do+1/di",
  "vars": "do,di",
  "note": ""
 },
 {
  "name": "Magnification",
  "formula": "−di/do",
  "vars": "di,do",
  "note": ""
 },
 {
  "name": "Capacitance",
  "formula": "C=Q/V",
  "vars": "Q,V",
  "note": ""
 },
 {
  "name": "Capacitor energy",
  "formula": "½·C·V²",
  "vars": "C,V",
  "note": ""
 },
 {
  "name": "Inductor energy",
  "formula": "½·L·I²",
  "vars": "L,I",
  "note": ""
 },
 {
  "name": "Resistors in series",
  "formula": "R₁+R₂+…",
  "vars": "R",
  "note": ""
 },
 {
  "name": "Resistors in parallel",
  "formula": "1/R=1/R₁+1/R₂+…",
  "vars": "R",
  "note": ""
 },
 {
  "name": "Ideal gas law",
  "formula": "PV=nRT",
  "vars": "n,T,V",
  "note": "Solve for P"
 },
 {
  "name": "Heat transfer",
  "formula": "Q=m·c·ΔT",
  "vars": "m,c,dT",
  "note": ""
 },
 {
  "name": "Pressure",
  "formula": "F/A",
  "vars": "F,A",
  "note": ""
 },
 {
  "name": "Buoyancy",
  "formula": "ρ·V·g",
  "vars": "rho,V",
  "note": ""
 },
 {
  "name": "Reynolds number",
  "formula": "ρ·v·L/μ",
  "vars": "rho,v,L,mu",
  "note": ""
 },
 {
  "name": "Drag force",
  "formula": "½·ρ·v²·Cd·A",
  "vars": "rho,v,Cd,A",
  "note": ""
 },
 {
  "name": "Lift force",
  "formula": "½·ρ·v²·Cl·A",
  "vars": "rho,v,Cl,A",
  "note": ""
 },
 {
  "name": "Torque",
  "formula": "r·F·sinθ",
  "vars": "r,F,theta",
  "note": ""
 },
 {
  "name": "Angular momentum",
  "formula": "I·ω",
  "vars": "I,omega",
  "note": ""
 },
 {
  "name": "Rotational KE",
  "formula": "½·I·ω²",
  "vars": "I,omega",
  "note": ""
 },
 {
  "name": "Present value",
  "formula": "FV/(1+r)ⁿ",
  "vars": "FV,r,n",
  "note": ""
 },
 {
  "name": "Future value annuity",
  "formula": "P·((1+r)ⁿ−1)/r",
  "vars": "P,r,n",
  "note": ""
 },
 {
  "name": "Rule of 72",
  "formula": "years ≈ 72/rate%",
  "vars": "rate",
  "note": "Doubling time"
 },
 {
  "name": "Break-even units",
  "formula": "fixed/(price−variable)",
  "vars": "fixed,price,variable",
  "note": ""
 },
 {
  "name": "Gross margin",
  "formula": "(revenue−COGS)/revenue",
  "vars": "revenue,cogs",
  "note": ""
 },
 {
  "name": "ROI",
  "formula": "(gain−cost)/cost",
  "vars": "gain,cost",
  "note": ""
 },
 {
  "name": "CAGR",
  "formula": "(end/start)^(1/years)−1",
  "vars": "start,end,years",
  "note": ""
 },
 {
  "name": "Sharpe ratio",
  "formula": "(return−riskfree)/σ",
  "vars": "ret,rf,sigma",
  "note": ""
 }
];
/* ---------- Expression parser (recursive descent) ---------- */
function tokenize(expr){var tokens=[],i=0,s=String(expr);
  while(i<s.length){var ch=s[i];
    if(ch===' '||ch==='\t'){i++;continue;}
    if(/[0-9.]/.test(ch)){var num='';var dot=false;
      while(i<s.length&&/[0-9.]/.test(s[i])){if(s[i]==='.'){if(dot)throw new Error('Bad number');dot=true;}num+=s[i++];}
      if(s[i]==='e'||s[i]==='E'){var j=i+1;if(s[j]==='+'||s[j]==='-')j++;
        if(/[0-9]/.test(s[j]||'')){num+=s[i++];if(s[i]==='+'||s[i]==='-')num+=s[i++];
          while(i<s.length&&/[0-9]/.test(s[i]))num+=s[i++];}}
      tokens.push({type:'num',value:parseFloat(num)});continue;}
    if(/[a-zA-Z_πφ]/.test(ch)){var name='';while(i<s.length&&/[a-zA-Z0-9_πφ]/.test(s[i]))name+=s[i++];
      tokens.push({type:'ident',value:name});continue;}
    if('+-*/^(),%!'.indexOf(ch)>=0){tokens.push({type:ch,value:ch});i++;continue;}
    if(ch==='×'){tokens.push({type:'*',value:'*'});i++;continue;}
    if(ch==='÷'){tokens.push({type:'/',value:'/'});i++;continue;}
    if(ch==='−'){tokens.push({type:'-',value:'-'});i++;continue;}
    throw new Error('Unexpected character: '+ch);}
  tokens.push({type:'end'});return tokens;}
var FUNCTIONS={sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,
 sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,sqrt:Math.sqrt,cbrt:Math.cbrt,abs:Math.abs,
 ln:Math.log,log:Math.log10,log2:Math.log2,exp:Math.exp,floor:Math.floor,ceil:Math.ceil,round:Math.round,
 sign:Math.sign,inv:function(x){return 1/x;},sqr:function(x){return x*x;},cube:function(x){return x*x*x;}};
var DEG_FUNCTIONS={sin:1,cos:1,tan:1};
function factorial(n){if(n<0||Math.floor(n)!==n)throw new Error('Factorial needs a non-negative integer');
  if(n>170)throw new Error('Factorial overflow');var r=1;for(var i=2;i<=n;i++)r*=i;return r;}
function evaluate(expr,opts){opts=opts||{};var tokens=tokenize(expr),pos=0;
  var vars=Object.assign({pi:Math.PI,'π':Math.PI,e:Math.E,phi:(1+Math.sqrt(5))/2,'φ':(1+Math.sqrt(5))/2,
    tau:Math.PI*2,ans:opts.ans||0},opts.vars||{});
  function peek(){return tokens[pos];}
  function next(){return tokens[pos++];}
  function expect(type){var t=next();if(t.type!==type)throw new Error('Expected '+type);return t;}
  function parseExpr(){var v=parseTerm();
    while(peek().type==='+'||peek().type==='-'){var op=next().type;var r=parseTerm();v=op==='+'?v+r:v-r;}
    return v;}
  function parseTerm(){var v=parseUnary();
    while(true){var t=peek();
      if(t.type==='*'||t.type==='/'){next();var r=parseUnary();
        if(t.type==='/'&&r===0)throw new Error('Division by zero');v=t.type==='*'?v*r:v/r;}
      else if(t.type==='num'||t.type==='ident'||t.type==='('){v=v*parseUnary();}
      else break;}
    return v;}
  function parseUnary(){if(peek().type==='-'){next();return -parseUnary();}
    if(peek().type==='+'){next();return parseUnary();}return parsePower();}
  function parsePower(){var base=parsePostfix();
    if(peek().type==='^'){next();var exp=parseUnary();return Math.pow(base,exp);}return base;}
  function parsePostfix(){var v=parseAtom();
    while(true){if(peek().type==='!'){next();v=factorial(v);}
      else if(peek().type==='%'){next();v=v/100;}
      else break;}
    return v;}
  function parseAtom(){var t=next();
    if(t.type==='num')return t.value;
    if(t.type==='('){var v=parseExpr();expect(')');return v;}
    if(t.type==='ident'){var name=t.value;
      if(peek().type==='('){next();var arg=parseExpr();
        var args=[arg];
        while(peek().type===','){next();args.push(parseExpr());}
        expect(')');
        if(name==='min')return Math.min.apply(null,args);
        if(name==='max')return Math.max.apply(null,args);
        if(name==='pow')return Math.pow(args[0],args[1]);
        if(name==='atan2')return Math.atan2(args[0],args[1]);
        if(name==='mod'){if(args[1]===0)throw new Error('Division by zero');return args[0]%args[1];}
        var fn=FUNCTIONS[name];if(!fn)throw new Error('Unknown function: '+name);
        var a=args[0];
        if(opts.degrees&&DEG_FUNCTIONS[name])a=a*Math.PI/180;
        var result=fn(a);
        if(opts.degrees&&(name==='asin'||name==='acos'||name==='atan'))result=result*180/Math.PI;
        return result;}
      if(name in vars)return vars[name];
      throw new Error('Unknown name: '+name);}
    throw new Error('Unexpected token');}
  var value=parseExpr();
  if(peek().type!=='end')throw new Error('Trailing characters');
  if(typeof value!=='number'||isNaN(value))throw new Error('Not a number');
  return value;}
function tryEvaluate(expr,opts){try{return{ok:true,value:evaluate(expr,opts)};}
  catch(e){return{ok:false,error:e.message};}}
function formatNumber(v,digits){if(!isFinite(v))return v>0?'∞':'−∞';
  if(v===0)return'0';
  var a=Math.abs(v);
  if(a>=1e12||a<1e-7)return v.toExponential(6).replace(/\.?0+e/,'e');
  var s=v.toPrecision(digits||12);
  if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');
  var parts=s.split('.');parts[0]=parts[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');
  return parts.join('.');}
function appendToTape(tape,expr,value){tape.push({expr:expr,value:value,at:new Date().toISOString()});
  return tape.slice(-100);}
function tapeTotal(tape){return tape.reduce(function(s,x){return s+x.value;},0);}
/* ---------- Converters ---------- */
function unitCategories(){var seen=[];UNITS.forEach(function(u){if(seen.indexOf(u.category)<0)seen.push(u.category);});
  return seen.concat(['temperature']);}
function unitsIn(cat){return UNITS.filter(function(u){return u.category===cat;});}
function convertUnit(value,fromSym,toSym){var from=null,to=null;
  UNITS.forEach(function(u){if(u.symbol===fromSym)from=u;if(u.symbol===toSym)to=u;});
  if(!from||!to)throw new Error('Unknown unit');
  if(from.category!==to.category)throw new Error('Incompatible units');
  return value*from.factor/to.factor;}
function convertTemp(value,from,to){var c;
  if(from==='C')c=value;else if(from==='F')c=(value-32)*5/9;else if(from==='K')c=value-273.15;
  else throw new Error('Unknown temperature unit');
  if(to==='C')return c;if(to==='F')return c*9/5+32;if(to==='K')return c+273.15;
  throw new Error('Unknown temperature unit');}
function currencyByCode(code){for(var i=0;i<CURRENCIES.length;i++)if(CURRENCIES[i].code===code)return CURRENCIES[i];return null;}
function convertCurrency(amount,fromCode,toCode){var f=currencyByCode(fromCode),t=currencyByCode(toCode);
  if(!f||!t)throw new Error('Unknown currency');
  return amount*f.twdPerUnit/t.twdPerUnit;}
function bmi(weightKg,heightM){if(heightM<=0)throw new Error('Height must be positive');
  return weightKg/(heightM*heightM);}
function bmiCategory(v){return v<18.5?'Underweight':v<24?'Healthy':v<27?'Overweight':'Obese';}
function tipSplit(bill,tipPct,people){people=Math.max(1,people||1);
  var total=bill*(1+tipPct/100);return{total:total,perPerson:total/people,tip:total-bill};}
function loanPayment(principal,annualRatePct,months){var r=annualRatePct/100/12;
  if(r===0)return principal/months;
  return principal*r/(1-Math.pow(1+r,-months));}
function compound(principal,ratePct,years,perYear){perYear=perYear||1;
  return principal*Math.pow(1+ratePct/100/perYear,perYear*years);}
function percentChange(oldV,newV){if(oldV===0)throw new Error('Old value is zero');return(newV-oldV)/oldV*100;}
function statsOf(list){if(!list.length)return null;
  var sorted=list.slice().sort(function(a,b){return a-b;});
  var sum=list.reduce(function(s,x){return s+x;},0),mean=sum/list.length;
  var variance=list.reduce(function(s,x){return s+(x-mean)*(x-mean);},0)/list.length;
  var mid=Math.floor(sorted.length/2);
  var median=sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;
  return{count:list.length,sum:sum,mean:mean,median:median,min:sorted[0],max:sorted[sorted.length-1],
    stdev:Math.sqrt(variance)};}
function toBase(n,base){if(base===2)return n.toString(2);if(base===8)return n.toString(8);
  if(base===16)return n.toString(16).toUpperCase();return String(n);}
function fromBase(s,base){var v=parseInt(s,base);if(isNaN(v))throw new Error('Bad number for base '+base);return v;}
function gcd(a,b){a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));
  while(b){var t=b;b=a%b;a=t;}return a;}
function lcm(a,b){return Math.abs(a*b)/gcd(a,b);}
function isPrime(n){if(n<2||Math.floor(n)!==n)return false;if(n%2===0)return n===2;
  for(var i=3;i*i<=n;i+=2)if(n%i===0)return false;return true;}
function primeFactors(n){var out=[],d=2;n=Math.round(Math.abs(n));
  while(d*d<=n){while(n%d===0){out.push(d);n/=d;}d+=d===2?1:2;}
  if(n>1)out.push(n);return out;}
var Module={UNITS:UNITS,CURRENCIES:CURRENCIES,CONSTANTS:CONSTANTS,FORMULAS:FORMULAS,tokenize:tokenize,evaluate:evaluate,
 tryEvaluate:tryEvaluate,formatNumber:formatNumber,factorial:factorial,appendToTape:appendToTape,tapeTotal:tapeTotal,
 unitCategories:unitCategories,unitsIn:unitsIn,convertUnit:convertUnit,convertTemp:convertTemp,convertCurrency:convertCurrency,
 currencyByCode:currencyByCode,bmi:bmi,bmiCategory:bmiCategory,tipSplit:tipSplit,loanPayment:loanPayment,compound:compound,
 percentChange:percentChange,statsOf:statsOf,toBase:toBase,fromBase:fromBase,gcd:gcd,lcm:lcm,isPrime:isPrime,primeFactors:primeFactors};
/* ---------- UI ---------- */
function h(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function btn(label,cls,fn){var b=h('button','appsb-btn '+(cls||''),label);b.type='button';b.addEventListener('click',fn);return b;}
function open(el,ctx){ctx=ctx||{};var storage=ctx.storage||null;
  function get(k,d){try{return storage?storage.get(k,d):d;}catch(e){return d;}}
  function set(k,v){try{if(storage)storage.set(k,v);}catch(e){}}
  var expr='',ans=0,degrees=true,scientific=true,tape=get('calc-tape',[]),mode='calc',memory=0;
  el.innerHTML='';var root=h('div','appsb-root appsb-calc');el.appendChild(root);
  function render(){root.innerHTML='';
    var tabs=h('div','appsb-toolbar');
    [['calc','🧮 Calculator'],['convert','🔁 Converter'],['currency','💱 Currency 模擬'],['tools','🧰 Tools'],['reference','📐 Reference']].forEach(function(m){
      tabs.appendChild(btn(m[1],'appsb-small-btn'+(mode===m[0]?' appsb-active':''),function(){mode=m[0];render();}));});
    root.appendChild(tabs);
    if(mode==='calc')renderCalc();
    else if(mode==='convert')renderConvert();
    else if(mode==='currency')renderCurrency();
    else if(mode==='tools')renderTools();
    else renderReference();}
  function renderCalc(){var wrap=h('div','appsb-calc-wrap');
    var left=h('div','appsb-calc-left');
    var display=h('div','appsb-display');
    var exprEl=h('div','appsb-expr',expr||'0');display.appendChild(exprEl);
    var res=expr?tryEvaluate(expr,{degrees:degrees,ans:ans}):{ok:true,value:ans};
    display.appendChild(h('div','appsb-result',res.ok?'= '+formatNumber(res.value):'⚠ '+res.error));
    left.appendChild(display);
    var opts=h('div','appsb-toolbar');
    opts.appendChild(btn(degrees?'DEG':'RAD','appsb-small-btn',function(){degrees=!degrees;render();}));
    opts.appendChild(btn(scientific?'Scientific':'Standard','appsb-small-btn',function(){scientific=!scientific;render();}));
    opts.appendChild(btn('MC','appsb-small-btn',function(){memory=0;render();}));
    opts.appendChild(btn('MR','appsb-small-btn',function(){expr+=String(memory);render();}));
    opts.appendChild(btn('M+','appsb-small-btn',function(){var r=tryEvaluate(expr||'0',{degrees:degrees,ans:ans});if(r.ok)memory+=r.value;render();}));
    opts.appendChild(h('span','appsb-muted appsb-small','M = '+formatNumber(memory)+' · Ans = '+formatNumber(ans)));
    left.appendChild(opts);
    var pad=h('div','appsb-keypad');
    function key(label,action,cls){pad.appendChild(btn(label,'appsb-key '+(cls||''),function(){action();render();}));}
    function ins(s){return function(){expr+=s;};}
    if(scientific){['sin(','cos(','tan(','ln(','log(','sqrt(','π','e','^','!','(',')','%','ans'].forEach(function(k){
      key(k.replace('(','')==='sin'?'sin':k,ins(k),'appsb-key-fn');});}
    key('C',function(){expr='';},'appsb-key-op');
    key('⌫',function(){expr=expr.slice(0,-1);},'appsb-key-op');
    key('÷',ins('/'),'appsb-key-op');key('×',ins('*'),'appsb-key-op');
    ['7','8','9'].forEach(function(d){key(d,ins(d));});key('−',ins('-'),'appsb-key-op');
    ['4','5','6'].forEach(function(d){key(d,ins(d));});key('+',ins('+'),'appsb-key-op');
    ['1','2','3'].forEach(function(d){key(d,ins(d));});
    key('=',function(){equals();},'appsb-key-eq');
    key('±',function(){expr=expr?'-('+expr+')':'-';});
    key('0',ins('0'));key('.',ins('.'));
    key('00',ins('00'));
    left.appendChild(pad);
    left.appendChild(h('p','appsb-muted appsb-small','Keyboard: type an expression and press Enter. Supports ^ ! % π e sin( cos( sqrt( ln( log( ans, implicit multiplication like 2π.'));
    wrap.appendChild(left);
    var tapeEl=h('div','appsb-tape');tapeEl.appendChild(h('h3','appsb-sub','🧾 History tape'));
    if(!tape.length)tapeEl.appendChild(h('p','appsb-muted','No calculations yet.'));
    tape.slice().reverse().forEach(function(x){var row=h('div','appsb-tape-row');
      row.appendChild(btn(x.expr,'appsb-link',function(){expr=x.expr;render();}));
      row.appendChild(h('strong','','= '+formatNumber(x.value)));tapeEl.appendChild(row);});
    tapeEl.appendChild(h('div','appsb-muted','Tape total: '+formatNumber(tapeTotal(tape))));
    tapeEl.appendChild(btn('Clear tape','appsb-danger',function(){tape=[];set('calc-tape',tape);render();}));
    wrap.appendChild(tapeEl);root.appendChild(wrap);
    function equals(){var r=tryEvaluate(expr,{degrees:degrees,ans:ans});
      if(r.ok){ans=r.value;tape=appendToTape(tape,expr,r.value);set('calc-tape',tape);expr=String(r.value);}}}
  function renderConvert(){var wrap=h('div','appsb-card');wrap.appendChild(h('h3','appsb-sub','🔁 Unit converter'));
    var catSel=h('select','appsb-select');
    unitCategories().forEach(function(c){var o=h('option','',c);o.value=c;catSel.appendChild(o);});
    var amount=h('input','appsb-search');amount.type='number';amount.value='1';
    var fromSel=h('select','appsb-select'),toSel=h('select','appsb-select');
    var out=h('div','appsb-big-result');
    function fillUnits(){var cat=catSel.value;fromSel.innerHTML='';toSel.innerHTML='';
      var list=cat==='temperature'?[{name:'Celsius',symbol:'C'},{name:'Fahrenheit',symbol:'F'},{name:'Kelvin',symbol:'K'}]:unitsIn(cat);
      list.forEach(function(u,i){var o1=h('option','',u.name+' ('+u.symbol+')');o1.value=u.symbol;fromSel.appendChild(o1);
        var o2=h('option','',u.name+' ('+u.symbol+')');o2.value=u.symbol;if(i===1)o2.selected=true;toSel.appendChild(o2);});
      update();}
    function update(){try{var v=parseFloat(amount.value)||0;
        var r=catSel.value==='temperature'?convertTemp(v,fromSel.value,toSel.value)
          :convertUnit(v,fromSel.value,toSel.value);
        out.textContent=formatNumber(v)+' '+fromSel.value+' = '+formatNumber(r)+' '+toSel.value;}
      catch(e){out.textContent='⚠ '+e.message;}}
    catSel.addEventListener('change',fillUnits);
    [amount,fromSel,toSel].forEach(function(x){x.addEventListener('input',update);x.addEventListener('change',update);});
    var row=h('div','appsb-toolbar');row.appendChild(catSel);row.appendChild(amount);
    row.appendChild(fromSel);row.appendChild(btn('⇄','',function(){var t=fromSel.value;fromSel.value=toSel.value;toSel.value=t;update();}));
    row.appendChild(toSel);wrap.appendChild(row);wrap.appendChild(out);
    wrap.appendChild(h('p','appsb-muted appsb-small','Includes Taiwanese units: 坪, 台斤, 台兩, 甲, 分, 尺, 寸.'));
    root.appendChild(wrap);fillUnits();}
  function renderCurrency(){var wrap=h('div','appsb-card');
    wrap.appendChild(h('h3','appsb-sub','💱 Currency converter'));
    wrap.appendChild(h('p','appsb-warn','模擬匯率（示意）— simulated reference rates only, not live market data.'));
    var amount=h('input','appsb-search');amount.type='number';amount.value='1000';
    var fromSel=h('select','appsb-select'),toSel=h('select','appsb-select');
    CURRENCIES.forEach(function(c){var o1=h('option','',c.code+' — '+c.name);o1.value=c.code;fromSel.appendChild(o1);
      var o2=h('option','',c.code+' — '+c.name);o2.value=c.code;if(c.code==='USD')o2.selected=true;toSel.appendChild(o2);});
    var out=h('div','appsb-big-result');
    function update(){var v=parseFloat(amount.value)||0;
      out.textContent=formatNumber(v)+' '+fromSel.value+' ≈ '+formatNumber(convertCurrency(v,fromSel.value,toSel.value))+' '+toSel.value;}
    [amount,fromSel,toSel].forEach(function(x){x.addEventListener('input',update);x.addEventListener('change',update);});
    var row=h('div','appsb-toolbar');row.appendChild(amount);row.appendChild(fromSel);
    row.appendChild(btn('⇄','',function(){var t=fromSel.value;fromSel.value=toSel.value;toSel.value=t;update();}));
    row.appendChild(toSel);wrap.appendChild(row);wrap.appendChild(out);
    var table=h('div','appsb-grid');
    CURRENCIES.forEach(function(c){var card=h('div','appsb-card');
      card.appendChild(h('div','appsb-card-title',c.code));
      card.appendChild(h('div','appsb-muted appsb-small',c.name+' · 1 '+c.code+' ≈ NT$'+c.twdPerUnit+'（示意）'));
      table.appendChild(card);});
    wrap.appendChild(table);root.appendChild(wrap);update();}
  function numInput(label,value){var wrap=h('label','appsb-field');wrap.appendChild(h('span','appsb-small',label));
    var input=h('input','appsb-search');input.type='number';input.value=value;wrap.appendChild(input);
    return{wrap:wrap,input:input,val:function(){return parseFloat(input.value)||0;}};}
  function renderTools(){var grid=h('div','appsb-grid');
    function tool(title,fields,compute){var card=h('div','appsb-card');card.appendChild(h('h3','appsb-sub',title));
      var inputs=fields.map(function(f){var n=numInput(f[0],f[1]);card.appendChild(n.wrap);return n;});
      var out=h('div','appsb-big-result');card.appendChild(out);
      function update(){try{out.textContent=compute(inputs.map(function(i){return i.val();}));}
        catch(e){out.textContent='⚠ '+e.message;}}
      inputs.forEach(function(i){i.input.addEventListener('input',update);});update();grid.appendChild(card);}
    tool('BMI',[['Weight (kg)',65],['Height (m)',1.7]],function(v){var b=bmi(v[0],v[1]);
      return formatNumber(b)+' — '+bmiCategory(b);});
    tool('Tip & split',[['Bill',1200],['Tip %',10],['People',4]],function(v){var r=tipSplit(v[0],v[1],v[2]);
      return 'Total '+formatNumber(r.total)+' · each '+formatNumber(r.perPerson);});
    tool('Loan payment',[['Principal',1000000],['Annual rate %',2.2],['Months',240]],function(v){
      return formatNumber(loanPayment(v[0],v[1],v[2]))+' / month';});
    tool('Compound growth',[['Principal',100000],['Rate %/yr',5],['Years',10]],function(v){
      return formatNumber(compound(v[0],v[1],v[2],12));});
    tool('Percent change',[['Old',80],['New',100]],function(v){
      return formatNumber(percentChange(v[0],v[1]))+'%';});
    tool('GCD / LCM / prime',[['a',48],['b',36]],function(v){
      return 'gcd '+gcd(v[0],v[1])+' · lcm '+lcm(v[0],v[1])+' · '+v[0]+(isPrime(v[0])?' is prime':' = '+primeFactors(v[0]).join('×'));});
    var statsCard=h('div','appsb-card');statsCard.appendChild(h('h3','appsb-sub','Statistics'));
    var statsInput=h('input','appsb-search');statsInput.value='4, 8, 15, 16, 23, 42';
    var statsOut=h('div','appsb-big-result');
    function updStats(){var list=statsInput.value.split(/[,\s]+/).filter(Boolean).map(Number).filter(function(x){return!isNaN(x);});
      var s=statsOf(list);statsOut.textContent=s?('n='+s.count+' mean '+formatNumber(s.mean)+' median '+formatNumber(s.median)+
        ' σ '+formatNumber(s.stdev)+' range '+formatNumber(s.min)+'–'+formatNumber(s.max)):'Enter numbers';}
    statsInput.addEventListener('input',updStats);statsCard.appendChild(statsInput);statsCard.appendChild(statsOut);
    grid.appendChild(statsCard);updStats();
    var baseCard=h('div','appsb-card');baseCard.appendChild(h('h3','appsb-sub','Base converter'));
    var baseInput=h('input','appsb-search');baseInput.value='255';
    var baseOut=h('div','appsb-big-result');
    function updBase(){var n=parseInt(baseInput.value,10);
      baseOut.textContent=isNaN(n)?'Enter an integer':'BIN '+toBase(n,2)+' · OCT '+toBase(n,8)+' · HEX '+toBase(n,16);}
    baseInput.addEventListener('input',updBase);baseCard.appendChild(baseInput);baseCard.appendChild(baseOut);
    grid.appendChild(baseCard);updBase();
    root.appendChild(grid);}
  function renderReference(){root.appendChild(h('h3','appsb-sub','📐 Constants'));
    var grid=h('div','appsb-grid');
    CONSTANTS.forEach(function(c){var card=h('div','appsb-card');
      card.appendChild(h('div','appsb-card-title',c.symbol+' — '+c.name));
      card.appendChild(h('div','appsb-muted appsb-small',String(c.value)+' '+c.unit));
      card.appendChild(btn('Insert','appsb-small-btn',function(){expr+=String(c.value);mode='calc';render();}));
      grid.appendChild(card);});
    root.appendChild(grid);root.appendChild(h('h3','appsb-sub','Formulas'));
    var grid2=h('div','appsb-grid');
    FORMULAS.forEach(function(f){var card=h('div','appsb-card');
      card.appendChild(h('div','appsb-card-title',f.name));
      card.appendChild(h('div','appsb-formula',f.formula));
      card.appendChild(h('div','appsb-muted appsb-small','Variables: '+f.vars+(f.note?' · '+f.note:'')));
      grid2.appendChild(card);});
    root.appendChild(grid2);}
  function onKey(e){if(mode!=='calc')return;
    if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'||e.target.tagName==='SELECT'))return;
    if(/^[0-9.+\-*/^()%!]$/.test(e.key)){expr+=e.key;render();}
    else if(e.key==='Enter'||e.key==='='){var r=tryEvaluate(expr,{degrees:degrees,ans:ans});
      if(r.ok){ans=r.value;tape=appendToTape(tape,expr,r.value);set('calc-tape',tape);expr=String(r.value);}render();}
    else if(e.key==='Backspace'){expr=expr.slice(0,-1);render();}
    else if(e.key==='Escape'){expr='';render();}}
  document.addEventListener('keydown',onKey);
  render();
  return{destroy:function(){document.removeEventListener('keydown',onKey);el.innerHTML='';}};}
Module.open=open;
if(typeof WBP!=='undefined'){WBP.Calculator=Module;WBP.registerApp({id:'calculator',name:'Calculator',icon:'🧮',category:'Utilities',open:open});}
})();

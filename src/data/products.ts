import type { ProductCatalog } from "@/types";

export const CATALOGS: Record<string, ProductCatalog> = {
  pulsa: {
    key: "pulsa",
    title: "Pulsa & Paket Data",
    desc: "Isi pulsa dan paket data. Operator terdeteksi otomatis dari nomor, paket data yang tampil mengikuti operatornya.",
    label: "Nomor HP",
    placeholder: "0812 xxxx xxxx",
    tabs: false,
    detectOperator: true,
    groups: [
      {
        name: "Pulsa All Operator",
        items: [
          { name: "Pulsa 5rb", price: 7000 },
          { name: "Pulsa 10rb", price: 12000 },
          { name: "Pulsa 15rb", price: 16300 },
          { name: "Pulsa 20rb", price: 21000 },
          { name: "Pulsa 25rb", price: 26300 },
          { name: "Pulsa 30rb", price: 31000 },
          { name: "Pulsa 50rb", price: 51000 },
          { name: "Pulsa 75rb", price: 76000 },
          { name: "Pulsa 100rb", price: 100500 },
          { name: "Pulsa 150rb", price: 151000 },
          { name: "Pulsa 200rb", price: 201000 },
          { name: "Pulsa 300rb", price: 301500 },
          { name: "Pulsa 500rb", price: 502000 },
          { name: "Pulsa 1jt", price: 1003000 }
        ]
      },
      {
        name: "Paket Data Telkomsel",
        operator: "Telkomsel",
        items: [
          { name: "Data Nasional 2 GB · 3 hari", price: 13400 },
          { name: "Data Nasional 2 GB · 5 hari", price: 13600 },
          { name: "Data Nasional 3 GB · 5 hari", price: 15400 },
          { name: "by.U 13 GB · 5 hari", price: 19900 },
          { name: "Data Nasional 2 GB · 7 hari", price: 21200 },
          { name: "by.U 12 GB · 14 hari", price: 28800 },
          { name: "Tsel Data 7 GB · 7 hari", price: 29200 },
          { name: "Data Nasional 5 GB · 30 hari", price: 48000 },
          { name: "All Net 6 GB · 30 hari", price: 64700 },
          { name: "All Net 8 GB · 30 hari", price: 71500 }
        ]
      },
      {
        name: "Paket Data Indosat",
        operator: "IM3 Indosat",
        items: [
          { name: "Freedom Internet 6 GB · 2 hari", price: 12800 },
          { name: "Freedom Internet 7 GB · 14 hari", price: 25800 },
          { name: "Gift Data 5 GB · 14 hari", price: 30000 },
          { name: "Freedom Internet 14 GB · 28 hari", price: 52400 },
          { name: "Freedom Spesial 30 GB · 30 hari", price: 56300 },
          { name: "Freedom Spesial 60 GB · 30 hari", price: 96800 },
          { name: "Istimewa 100 GB · 30 hari", price: 103000 },
          { name: "Gift Data 17 GB · 14 hari", price: 97600 },
          { name: "Freedom Internet 50 GB · 28 hari", price: 124000 },
          { name: "Istimewa 160 GB · 30 hari", price: 127200 },
          { name: "Istimewa 240 GB · 30 hari", price: 150000 }
        ]
      },
      {
        name: "Paket Data XL",
        operator: "XL",
        items: [
          { name: "Data Flex Mini 6 GB · 3 hari", price: 15700 },
          { name: "Data Flex Mini 6 GB · 7 hari", price: 20800 },
          { name: "Data Flex Mini 10 GB · 7 hari", price: 25700 },
          { name: "Data Flex 5 GB · 14 hari", price: 34500 },
          { name: "Data Flex 7 GB · 28 hari", price: 35400 },
          { name: "Data Flex 10 GB · 28 hari", price: 39500 },
          { name: "Data Flex 13 GB · 28 hari", price: 48600 },
          { name: "Data Flex 23 GB · 28 hari", price: 57400 },
          { name: "Data Flex 26 GB · 28 hari", price: 66700 },
          { name: "Data Flex 34 GB · 28 hari", price: 75400 }
        ]
      },
      {
        name: "Paket Data Axis",
        operator: "AXIS",
        items: [
          { name: "AIGO Mini 5 GB + Lokal · 1 hari", price: 9000 },
          { name: "AIGO Mini 5 GB + Lokal · 2 hari", price: 10400 },
          { name: "AIGO Mini 3 GB + Lokal · 3 hari", price: 11100 },
          { name: "AIGO Mini 8,5 GB + Lokal · 3 hari", price: 14500 },
          { name: "AIGO Mini 9,5 GB + Lokal · 3 hari", price: 17800 },
          { name: "Paket Harian 5,5 GB + Lokal · 5 hari", price: 17800 },
          { name: "Paket Harian 10 GB + Lokal · 5 hari", price: 23700 },
          { name: "AIGO Mini 5 GB + Lokal · 14 hari", price: 25500 }
        ]
      },
      {
        name: "Paket Data Tri",
        operator: "Tri (3)",
        items: [
          { name: "Data Happy 6 GB · 1 hari", price: 8600 },
          { name: "Gift Data 1 GB · 14 hari", price: 7300 },
          { name: "Gift Data 2 GB · 14 hari", price: 12900 },
          { name: "Happy Harian 3 GB + 1 GB Lokal · 3 hari", price: 13500 },
          { name: "Gift Data 3 GB · 7 hari", price: 18900 },
          { name: "Gift Data 3 GB · 14 hari", price: 18900 },
          { name: "Gift Data 3,5 GB · 30 hari", price: 21700 },
          { name: "Gift Data 4 GB · 14 hari", price: 24500 },
          { name: "Gift Data 5 GB · 14 hari", price: 30000 },
          { name: "Gift Data 17 GB · 14 hari", price: 97600 }
        ]
      },
      {
        name: "Paket Data Smartfren",
        operator: "Smartfren",
        items: [
          { name: "Smart Data 8 GB + Unlimited Nonstop · 1 hari", price: 9400 },
          { name: "Smart Data 1 GB · 7 hari", price: 10500 },
          { name: "Smart Data 1 GB · 1 hari", price: 11000 },
          { name: "Smart Data 4 GB · 3 hari", price: 12000 },
          { name: "Unlimited Nonstop 2 GB · 10 hari", price: 14000 },
          { name: "Smart Data 6 GB · 7 hari", price: 19000 },
          { name: "Smart Data 3 GB · 7 hari", price: 22400 },
          { name: "Smart Data 3 GB + Unlimited Nonstop · 14 hari", price: 22500 },
          { name: "Smart Data 5 GB · 14 hari", price: 23500 },
          { name: "Smart Data 7 GB + Unlimited · 30 hari", price: 34900 }
        ]
      }
    ]
  },
  pln: {
    key: "pln",
    title: "Token Listrik PLN",
    desc: "Beli token listrik prabayar. Kode token tampil di Cek Transaksi setelah pesanan diproses admin.",
    label: "Nomor Meter / ID Pelanggan",
    placeholder: "1234 5678 901",
    tabs: false,
    groups: [
      {
        name: "Token Listrik",
        items: [
          { name: "Token 20rb", price: 22500 },
          { name: "Token 50rb", price: 52500 },
          { name: "Token 100rb", price: 102500 },
          { name: "Token 200rb", price: 202500 },
          { name: "Token 500rb", price: 502500 },
          { name: "Token 1jt", price: 1002500 }
        ]
      }
    ]
  },
  ewallet: {
    key: "ewallet",
    title: "Top Up E-Wallet",
    desc: "Isi saldo 9 e-wallet ke nomor terdaftar. Pilih e-wallet di tab, lalu pilih nominal.",
    label: "Nomor HP terdaftar",
    placeholder: "0812 xxxx xxxx",
    tabs: true,
    groups: [
      {
        name: "DANA",
        note: "Admin Rp 1.000",
        items: [
          { name: "DANA 10rb", price: 11000 },
          { name: "DANA 15rb", price: 16000 },
          { name: "DANA 20rb", price: 21000 },
          { name: "DANA 25rb", price: 26000 },
          { name: "DANA 30rb", price: 31000 },
          { name: "DANA 40rb", price: 41000 },
          { name: "DANA 50rb", price: 51000 },
          { name: "DANA 75rb", price: 76000 },
          { name: "DANA 100rb", price: 101000 },
          { name: "DANA 150rb", price: 151000 },
          { name: "DANA 200rb", price: 201000 },
          { name: "DANA 250rb", price: 251000 },
          { name: "DANA 300rb", price: 301000 },
          { name: "DANA 400rb", price: 401000 },
          { name: "DANA 500rb", price: 501000 },
          { name: "DANA 750rb", price: 751000 },
          { name: "DANA 1jt", price: 1001000 }
        ]
      },
      {
        name: "OVO",
        note: "Admin Rp 1.500",
        items: [
          { name: "OVO 10rb", price: 11500 },
          { name: "OVO 15rb", price: 16500 },
          { name: "OVO 20rb", price: 21500 },
          { name: "OVO 25rb", price: 26500 },
          { name: "OVO 30rb", price: 31500 },
          { name: "OVO 40rb", price: 41500 },
          { name: "OVO 50rb", price: 51500 },
          { name: "OVO 75rb", price: 76500 },
          { name: "OVO 100rb", price: 101500 },
          { name: "OVO 150rb", price: 151500 },
          { name: "OVO 200rb", price: 201500 },
          { name: "OVO 250rb", price: 251500 },
          { name: "OVO 300rb", price: 301500 },
          { name: "OVO 400rb", price: 401500 },
          { name: "OVO 500rb", price: 501500 },
          { name: "OVO 750rb", price: 751500 },
          { name: "OVO 1jt", price: 1001500 }
        ]
      },
      {
        name: "GoPay",
        note: "Admin Rp 1.500",
        items: [
          { name: "GoPay 10rb", price: 11500 },
          { name: "GoPay 15rb", price: 16500 },
          { name: "GoPay 20rb", price: 21500 },
          { name: "GoPay 25rb", price: 26500 },
          { name: "GoPay 30rb", price: 31500 },
          { name: "GoPay 40rb", price: 41500 },
          { name: "GoPay 50rb", price: 51500 },
          { name: "GoPay 75rb", price: 76500 },
          { name: "GoPay 100rb", price: 101500 },
          { name: "GoPay 150rb", price: 151500 },
          { name: "GoPay 200rb", price: 201500 },
          { name: "GoPay 250rb", price: 251500 },
          { name: "GoPay 300rb", price: 301500 },
          { name: "GoPay 400rb", price: 401500 },
          { name: "GoPay 500rb", price: 501500 },
          { name: "GoPay 750rb", price: 751500 },
          { name: "GoPay 1jt", price: 1001500 }
        ]
      },
      {
        name: "ShopeePay",
        note: "Admin Rp 1.000",
        items: [
          { name: "ShopeePay 10rb", price: 11000 },
          { name: "ShopeePay 15rb", price: 16000 },
          { name: "ShopeePay 20rb", price: 21000 },
          { name: "ShopeePay 25rb", price: 26000 },
          { name: "ShopeePay 30rb", price: 31000 },
          { name: "ShopeePay 40rb", price: 41000 },
          { name: "ShopeePay 50rb", price: 51000 },
          { name: "ShopeePay 75rb", price: 76000 },
          { name: "ShopeePay 100rb", price: 101000 },
          { name: "ShopeePay 150rb", price: 151000 },
          { name: "ShopeePay 200rb", price: 201000 },
          { name: "ShopeePay 250rb", price: 251000 },
          { name: "ShopeePay 300rb", price: 301000 },
          { name: "ShopeePay 400rb", price: 401000 },
          { name: "ShopeePay 500rb", price: 501000 },
          { name: "ShopeePay 750rb", price: 751000 },
          { name: "ShopeePay 1jt", price: 1001000 }
        ]
      },
      {
        name: "LinkAja",
        note: "Admin Rp 1.500",
        items: [
          { name: "LinkAja 10rb", price: 11500 },
          { name: "LinkAja 15rb", price: 16500 },
          { name: "LinkAja 20rb", price: 21500 },
          { name: "LinkAja 25rb", price: 26500 },
          { name: "LinkAja 30rb", price: 31500 },
          { name: "LinkAja 40rb", price: 41500 },
          { name: "LinkAja 50rb", price: 51500 },
          { name: "LinkAja 75rb", price: 76500 },
          { name: "LinkAja 100rb", price: 101500 },
          { name: "LinkAja 150rb", price: 151500 },
          { name: "LinkAja 200rb", price: 201500 },
          { name: "LinkAja 250rb", price: 251500 },
          { name: "LinkAja 300rb", price: 301500 },
          { name: "LinkAja 400rb", price: 401500 },
          { name: "LinkAja 500rb", price: 501500 },
          { name: "LinkAja 750rb", price: 751500 },
          { name: "LinkAja 1jt", price: 1001500 }
        ]
      },
      {
        name: "i.saku",
        note: "Admin Rp 1.500",
        items: [
          { name: "i.saku 10rb", price: 11500 },
          { name: "i.saku 15rb", price: 16500 },
          { name: "i.saku 20rb", price: 21500 },
          { name: "i.saku 25rb", price: 26500 },
          { name: "i.saku 30rb", price: 31500 },
          { name: "i.saku 40rb", price: 41500 },
          { name: "i.saku 50rb", price: 51500 },
          { name: "i.saku 75rb", price: 76500 },
          { name: "i.saku 100rb", price: 101500 },
          { name: "i.saku 150rb", price: 151500 },
          { name: "i.saku 200rb", price: 201500 },
          { name: "i.saku 250rb", price: 251500 },
          { name: "i.saku 300rb", price: 301500 },
          { name: "i.saku 400rb", price: 401500 },
          { name: "i.saku 500rb", price: 501500 },
          { name: "i.saku 750rb", price: 751500 },
          { name: "i.saku 1jt", price: 1001500 }
        ]
      },
      {
        name: "Sakuku",
        note: "Admin Rp 1.500",
        items: [
          { name: "Sakuku 10rb", price: 11500 },
          { name: "Sakuku 15rb", price: 16500 },
          { name: "Sakuku 20rb", price: 21500 },
          { name: "Sakuku 25rb", price: 26500 },
          { name: "Sakuku 30rb", price: 31500 },
          { name: "Sakuku 40rb", price: 41500 },
          { name: "Sakuku 50rb", price: 51500 },
          { name: "Sakuku 75rb", price: 76500 },
          { name: "Sakuku 100rb", price: 101500 },
          { name: "Sakuku 150rb", price: 151500 },
          { name: "Sakuku 200rb", price: 201500 },
          { name: "Sakuku 250rb", price: 251500 },
          { name: "Sakuku 300rb", price: 301500 },
          { name: "Sakuku 400rb", price: 401500 },
          { name: "Sakuku 500rb", price: 501500 },
          { name: "Sakuku 750rb", price: 751500 },
          { name: "Sakuku 1jt", price: 1001500 }
        ]
      },
      {
        name: "AstraPay",
        note: "Admin Rp 1.500",
        items: [
          { name: "AstraPay 10rb", price: 11500 },
          { name: "AstraPay 15rb", price: 16500 },
          { name: "AstraPay 20rb", price: 21500 },
          { name: "AstraPay 25rb", price: 26500 },
          { name: "AstraPay 30rb", price: 31500 },
          { name: "AstraPay 40rb", price: 41500 },
          { name: "AstraPay 50rb", price: 51500 },
          { name: "AstraPay 75rb", price: 76500 },
          { name: "AstraPay 100rb", price: 101500 },
          { name: "AstraPay 150rb", price: 151500 },
          { name: "AstraPay 200rb", price: 201500 },
          { name: "AstraPay 250rb", price: 251500 },
          { name: "AstraPay 300rb", price: 301500 },
          { name: "AstraPay 400rb", price: 401500 },
          { name: "AstraPay 500rb", price: 501500 },
          { name: "AstraPay 750rb", price: 751500 },
          { name: "AstraPay 1jt", price: 1001500 }
        ]
      },
      {
        name: "Doku",
        note: "Admin Rp 1.500",
        items: [
          { name: "Doku 10rb", price: 11500 },
          { name: "Doku 15rb", price: 16500 },
          { name: "Doku 20rb", price: 21500 },
          { name: "Doku 25rb", price: 26500 },
          { name: "Doku 30rb", price: 31500 },
          { name: "Doku 40rb", price: 41500 },
          { name: "Doku 50rb", price: 51500 },
          { name: "Doku 75rb", price: 76500 },
          { name: "Doku 100rb", price: 101500 },
          { name: "Doku 150rb", price: 151500 },
          { name: "Doku 200rb", price: 201500 },
          { name: "Doku 250rb", price: 251500 },
          { name: "Doku 300rb", price: 301500 },
          { name: "Doku 400rb", price: 401500 },
          { name: "Doku 500rb", price: 501500 },
          { name: "Doku 750rb", price: 751500 },
          { name: "Doku 1jt", price: 1001500 }
        ]
      }
    ]
  },
  game: {
    key: "game",
    title: "Top Up Game",
    desc: "12 game populer. Pilih game di tab, masukkan ID, lalu pilih nominal.",
    label: "User ID / Player ID",
    placeholder: "Contoh: 12345678 (1234)",
    tabs: true,
    groups: [
      {
        name: "Mobile Legends",
        note: "User ID & Zone ID ada di profil lobby",
        fields: [
          {
            key: "userId",
            label: "User ID",
            placeholder: "12345678",
            type: "number"
          },
          {
            key: "zoneId",
            label: "Zone ID",
            placeholder: "1234",
            type: "number",
            hint: "Angka di dalam kurung",
            prefix: "(",
            suffix: ")"
          }
        ],
        items: [
          { name: "5 Diamond", price: 1800 },
          { name: "12 Diamond", price: 4100 },
          { name: "28 Diamond", price: 9300 },
          { name: "86 Diamond", price: 26900 },
          { name: "172 Diamond", price: 53600 },
          { name: "257 Diamond", price: 80100 },
          { name: "344 Diamond", price: 107600 },
          { name: "429 Diamond", price: 134000 },
          { name: "706 Diamond", price: 216600 },
          { name: "1.412 Diamond", price: 433100 },
          { name: "2.195 Diamond", price: 638400 },
          { name: "5.000 Diamond", price: 1434400 },
          { name: "Weekly Diamond Pass", price: 32800 }
        ]
      },
      {
        name: "Free Fire",
        note: "Player ID ada di bawah nickname di lobby",
        fields: [
          {
            key: "playerId",
            label: "Player ID",
            placeholder: "123456789",
            type: "number"
          }
        ],
        items: [
          { name: "5 Diamond", price: 1000 },
          { name: "12 Diamond", price: 2100 },
          { name: "50 Diamond", price: 7400 },
          { name: "70 Diamond", price: 9800 },
          { name: "140 Diamond", price: 19800 },
          { name: "355 Diamond", price: 49000 },
          { name: "720 Diamond", price: 97900 },
          { name: "1.450 Diamond", price: 197800 },
          { name: "2.180 Diamond", price: 293800 },
          { name: "7.290 Diamond", price: 982700 },
          { name: "Membership Mingguan", price: 30800 },
          { name: "Membership Bulanan", price: 92300 }
        ]
      },
      {
        name: "PUBG Mobile",
        note: "Character ID ada di profil, bukan nama karakter",
        fields: [
          {
            key: "characterId",
            label: "Character ID",
            placeholder: "5123456789",
            type: "number",
            hint: "Hanya angka profil"
          }
        ],
        items: [
          { name: "60 UC", price: 17200 },
          { name: "120 UC", price: 34400 },
          { name: "180 UC", price: 51500 },
          { name: "325 UC", price: 81200 },
          { name: "660 UC", price: 170500 },
          { name: "985 UC", price: 254400 },
          { name: "1.800 UC", price: 409900 },
          { name: "3.850 UC", price: 820800 },
          { name: "8.100 UC", price: 1642300 }
        ]
      },
      {
        name: "Genshin Impact",
        note: "UID & server ada di profil in-game",
        fields: [
          {
            key: "uid",
            label: "UID",
            placeholder: "123456789",
            type: "number"
          },
          {
            key: "server",
            label: "Server",
            type: "select",
            options: [
              "Asia",
              "Europe",
              "America",
              "TW/HK/MO",
              "SAR (Korea/Japan/SEA)"
            ],
            defaultValue: "Asia",
            prefix: "(",
            suffix: ")"
          }
        ],
        items: [
          { name: "60 Genesis Crystals", price: 16800 },
          { name: "330 Genesis Crystals", price: 82300 },
          { name: "1.090 Genesis Crystals", price: 258900 },
          { name: "2.240 Genesis Crystals", price: 496400 },
          { name: "3.880 Genesis Crystals", price: 827300 },
          { name: "Blessing of the Welkin Moon", price: 82300 }
        ]
      },
      {
        name: "Honkai: Star Rail",
        note: "UID & server ada di profil in-game",
        fields: [
          {
            key: "uid",
            label: "UID",
            placeholder: "123456789",
            type: "number"
          },
          {
            key: "server",
            label: "Server",
            type: "select",
            options: [
              "Asia",
              "Europe",
              "America",
              "TW/HK/MO",
              "SAR (Korea/Japan/SEA)"
            ],
            defaultValue: "Asia",
            prefix: "(",
            suffix: ")"
          }
        ],
        items: [
          { name: "60 Oneiric Shard", price: 12200 },
          { name: "300+30 Oneiric Shard", price: 63100 },
          { name: "980+110 Oneiric Shard", price: 190100 },
          { name: "1980+260 Oneiric Shard", price: 486200 },
          { name: "Express Supply Pass", price: 59900 }
        ]
      },
      {
        name: "Valorant",
        note: "Riot ID ada di kanan atas profil game",
        fields: [
          {
            key: "riotId",
            label: "Riot ID",
            placeholder: "Nama#TAG",
            type: "text",
            hint: "Format: Nama#TAG"
          }
        ],
        items: [
          { name: "475 VP", price: 54700 },
          { name: "1.000 VP", price: 109900 },
          { name: "2.050 VP", price: 219600 },
          { name: "3.650 VP", price: 381600 },
          { name: "5.350 VP", price: 534700 }
        ]
      },
      {
        name: "Call of Duty Mobile",
        note: "Player ID ada di profil akun",
        fields: [
          {
            key: "playerId",
            label: "Player ID",
            placeholder: "1234567890",
            type: "number"
          }
        ],
        items: [
          { name: "31 CP", price: 4900 },
          { name: "63 CP", price: 9700 },
          { name: "128 CP", price: 19300 },
          { name: "321 CP", price: 48300 },
          { name: "645 CP", price: 96500 },
          { name: "800 CP", price: 115800 },
          { name: "1.373 CP", price: 192900 },
          { name: "2.060 CP", price: 289300 },
          { name: "2.750 CP", price: 366500 },
          { name: "3.564 CP", price: 482200 },
          { name: "5.619 CP", price: 704000 },
          { name: "7.656 CP", price: 964300 }
        ]
      },
      {
        name: "Roblox",
        note: "Username akun Roblox kamu",
        fields: [
          {
            key: "username",
            label: "Username Roblox",
            placeholder: "NamaPemain",
            type: "text"
          }
        ],
        items: [
          { name: "80 Robux", price: 26600 },
          { name: "400 Robux", price: 84900 },
          { name: "800 Robux", price: 169700 },
          { name: "1.700 Robux", price: 354700 }
        ]
      },
      {
        name: "Honor of Kings",
        note: "UID ada di pengaturan profil (View UID)",
        fields: [
          {
            key: "playerId",
            label: "Player ID (UID)",
            placeholder: "123456789012",
            type: "number",
            hint: "10–12 digit"
          }
        ],
        items: [
          { name: "80 Tokens", price: 16400 },
          { name: "240 Tokens", price: 49400 },
          { name: "400 Tokens", price: 81700 },
          { name: "800 Tokens", price: 162600 },
          { name: "1.200 Tokens", price: 246900 }
        ]
      },
      {
        name: "Arena of Valor",
        note: "Open ID ada di pengaturan > Umum",
        fields: [
          {
            key: "openId",
            label: "Open ID",
            placeholder: "123456789",
            type: "number"
          }
        ],
        items: [
          { name: "40 Voucher", price: 8900 },
          { name: "90 Voucher", price: 17900 },
          { name: "230 Voucher", price: 44600 },
          { name: "470 Voucher", price: 89100 }
        ]
      },
      {
        name: "Point Blank",
        note: "Zepetto ID ada di pojok kanan atas website Zepetto",
        fields: [
          {
            key: "zepettoId",
            label: "Zepetto ID",
            placeholder: "1234567890",
            type: "text",
            hint: "Bukan username in-game"
          }
        ],
        items: [
          { name: "1.200 Cash", price: 10100 },
          { name: "6.000 Cash", price: 50200 },
          { name: "12.000 Cash", price: 99200 }
        ]
      },
      {
        name: "Steam Wallet",
        note: "Kode voucher dikirim setelah pembayaran",
        fields: [],
        targetLabel: "Kode voucher",
        items: [
          { name: "Steam Wallet 45rb", price: 46000 },
          { name: "Steam Wallet 60rb", price: 61500 },
          { name: "Steam Wallet 90rb", price: 92500 },
          { name: "Steam Wallet 120rb", price: 122500 },
          { name: "Steam Wallet 250rb", price: 255000 }
        ]
      }
    ]
  },
  bpjs: {
    key: "bpjs",
    title: "BPJS Kesehatan",
    desc: "Bayar iuran BPJS Kesehatan. Pilih kelas dan jumlah bulan.",
    label: "Nomor VA BPJS",
    placeholder: "8888 0123 4567",
    tabs: false,
    groups: [
      {
        name: "BPJS Kelas 1",
        note: "Sudah termasuk admin",
        items: [
          { name: "1 bulan", price: 152500 },
          { name: "2 bulan", price: 302500 },
          { name: "3 bulan", price: 452500 },
          { name: "4 bulan", price: 602500 },
          { name: "5 bulan", price: 752500 },
          { name: "6 bulan", price: 902500 },
          { name: "9 bulan", price: 1352500 },
          { name: "12 bulan", price: 1802500 }
        ]
      },
      {
        name: "BPJS Kelas 2",
        note: "Sudah termasuk admin",
        items: [
          { name: "1 bulan", price: 102500 },
          { name: "2 bulan", price: 202500 },
          { name: "3 bulan", price: 302500 },
          { name: "4 bulan", price: 402500 },
          { name: "5 bulan", price: 502500 },
          { name: "6 bulan", price: 602500 },
          { name: "9 bulan", price: 902500 },
          { name: "12 bulan", price: 1202500 }
        ]
      },
      {
        name: "BPJS Kelas 3",
        note: "Sudah termasuk admin",
        items: [
          { name: "1 bulan", price: 37500 },
          { name: "2 bulan", price: 72500 },
          { name: "3 bulan", price: 107500 },
          { name: "4 bulan", price: 142500 },
          { name: "5 bulan", price: 177500 },
          { name: "6 bulan", price: 212500 },
          { name: "9 bulan", price: 317500 },
          { name: "12 bulan", price: 422500 }
        ]
      }
    ]
  }
};

/** Tab cepat di homepage. `nominals` dalam ribuan, dicocokkan dengan akhiran nama produk. */
export const QUICK_TABS = [
  { key: "pulsa", label: "Pulsa", field: "Nomor HP", placeholder: "0812 xxxx xxxx", nominals: [5, 10, 20, 25, 50, 100] },
  { key: "pln", label: "PLN", field: "Nomor Meter / ID Pelanggan", placeholder: "1234 5678 901", nominals: [20, 50, 100, 200, 500, 1000] },
  { key: "ewallet", label: "E-Wallet", field: "Nomor HP terdaftar", placeholder: "0812 xxxx xxxx", nominals: [20, 50, 100, 200, 300, 500] },
] as const;

export type QuickTab = (typeof QUICK_TABS)[number];

export const CATALOG_KEYS = Object.keys(CATALOGS);

window.GEM_WALLETS = {
 "generated_at": 1796931088,
 "provider": "rpc",
 "criteria": {
  "entry_min_usd": 100.0,
  "entry_max_usd": 500.0,
  "gem_profit_usd": 100000.0,
  "min_gems": 0,
  "min_multiple": 5.0,
  "min_trades": 5,
  "verified_only": true,
  "grace_hours": 72.0,
  "count_unrealized": false,
  "all_entries_in_range": false,
  "max_tokens": 300
 },
 "sources": {
  "seeds": {
   "ok": true,
   "wallets": 0
  },
  "pump-board": {
   "ok": true,
   "wallets": 25
  },
  "kolscan": {
   "ok": true,
   "wallets": 10
  },
  "fomo-top50": {
   "ok": true,
   "wallets": 96
  },
  "fomo": {
   "ok": false,
   "error": "FOMOAPI_KEY not set (Fomo's leaderboard is only inside the app; fomoapi.io is an unofficial API for it). Or paste Fomo wallets into wallets/seeds.txt"
  },
  "st-kols": {
   "ok": false,
   "error": "SOLANATRACKER_API_KEY not set"
  },
  "st-top": {
   "ok": false,
   "error": "SOLANATRACKER_API_KEY not set"
  },
  "gmgn": {
   "ok": false,
   "error": "GMGN_API_KEY not set (create one at gmgn.ai/ai)"
  },
  "verified-early": {
   "ok": true,
   "wallets": 10,
   "coins": 26
  },
  "pump-gems": {
   "ok": false,
   "error": "gem search needs SOLANATRACKER_API_KEY or GMGN_API_KEY (to see who made money on each coin)"
  }
 },
 "counts": {
  "scanned": 140,
  "strict": 0,
  "gem_hunter": 0,
  "rejected": 81,
  "error": 59
 },
 "wallets": [
  {
   "wallet": "FY919jJnaRo55UZ3H9cnm1xKi9pyEG2m2oSakBifx5PN",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #16 @Notepad_H ($212.0k PnL, 238 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 65,
    "judged": 65,
    "open": 0,
    "gems": 1,
    "wins_min_multiple": 2,
    "losses": 56,
    "min_multiple": 0.0,
    "median_multiple": 0.36,
    "best_multiple": 33.04,
    "invested_usd": 81544.13,
    "realized_usd": 21672.59,
    "gem_profit_usd": 54295.31,
    "hit_rate": 0.015,
    "unverified": 52,
    "tx_count": 788
   },
   "reasons": [
    "1 winning trade(s) (5x+ on verified coins); needs 5",
    "63 trade(s) under 5x (worst 0.00x)",
    "52 trade(s) in coins Jupiter has not verified"
   ],
   "flags": [],
   "notes": [
    "29 trade(s) placed through the Fomo app"
   ],
   "data_source": "helius",
   "gems": [
    {
     "mint": "Eg2ymQ2aQqjMcibnmTt8erC6Tvk9PVpJZCxvVPJz2agu",
     "symbol": "PUMPCADE",
     "cost_usd": 1694.44,
     "proceeds_usd": 55989.75,
     "value_usd": 0.0,
     "profit_usd": 54295.31,
     "multiple": 33.04,
     "buys": 2,
     "sells": 17,
     "first_buy_ts": 1758701379,
     "last_trade_ts": 1776189504,
     "launched_ts": 1758413209,
     "first_buy_sig": "3WozjUn2EfBfNqnkY6sgxSv1VFpRLKVtJhVtJiz7RVbe3ExKMKx7DrXfuSUMJ1ebW8TW2AAyqmXMdqKgoPfgoHkm",
     "verified": true,
     "flags": []
    }
   ],
   "trades": [
    {
     "mint": "Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk",
     "symbol": "USELESS",
     "cost_usd": 10.0,
     "proceeds_usd": 0.0,
     "value_usd": 5.9,
     "profit_usd": -10.0,
     "multiple": 0.59,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1793768762,
     "last_trade_ts": 1793768762,
     "launched_ts": 1746886996,
     "first_buy_sig": "5F4bXVKBvQGdC8UXJPAbFMm7wBvWqRUsV1ZWzoK6EkmrBsZqudQd2tTgLXzS6KYMxPQRgbjerBNXMheLedW83Mbk",
     "verified": true,
     "flags": []
    },
    {
     "mint": "ZrueWB1YvjruJpTGiJSYYfyuL71FZeeSUwJY1ZPeyes",
     "symbol": "",
     "cost_usd": 1000.0,
     "proceeds_usd": 558.94,
     "value_usd": 0.0,
     "profit_usd": -441.06,
     "multiple": 0.56,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790431405,
     "last_trade_ts": 1790447380,
     "launched_ts": null,
     "first_buy_sig": "cCP2MymxQfz7nk9b8fHAnLdL3d3UnoqnLnNvwQVrEkWuuquQtCnqtMHeqts4ZKRdSrbkFTRSvrqHhfDV4tHTPw5",
     "verified": false,
     "flags": []
    },
    {
     "mint": "69LjZUUzxj3Cb3Fxeo1X4QpYEQTboApkhXTysPpbpump",
     "symbol": "CODEC",
     "cost_usd": 3891.47,
     "proceeds_usd": 8006.67,
     "value_usd": 0.0,
     "profit_usd": 4115.2,
     "multiple": 2.06,
     "buys": 6,
     "sells": 2,
     "first_buy_ts": 1782394795,
     "last_trade_ts": 1789073093,
     "launched_ts": 1745531898,
     "first_buy_sig": "4K3rQbRxR6m9KtXhcWtd3QkX6QkVZKR59xbfB7G5drC8MVnBHyNejMSo8oAsETTzyT5RUv87tbgtd9cY2tWTcaJN",
     "verified": true,
     "flags": []
    },
    {
     "mint": "92QPy1K3yiQfEf6chrq8k1LbXWgsw4sAUQWxuqxupump",
     "symbol": "",
     "cost_usd": 264.15,
     "proceeds_usd": 180.91,
     "value_usd": 0.0,
     "profit_usd": -83.25,
     "multiple": 0.68,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1776782186,
     "last_trade_ts": 1776782358,
     "launched_ts": null,
     "first_buy_sig": "2zPozjpZMTjY6fYdYGzcpomwgDx2GBANoyVYQ2iJgtb7d8ddXFwSriFj7pRBgPigtGKxWpAQdMMf7KrtCvorrexY",
     "verified": false,
     "flags": []
    },
    {
     "mint": "7BC22ppHGeCdhpxNVyJMxV51y1qzkAcEd8YXtzX8pump",
     "symbol": "",
     "cost_usd": 6.0,
     "proceeds_usd": 0.0,
     "value_usd": 4.2,
     "profit_usd": -6.0,
     "multiple": 0.7,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1775142434,
     "last_trade_ts": 1775142434,
     "launched_ts": null,
     "first_buy_sig": "4H3oApjctwL568u86b1L2C3ExiE8VWLLUwgwDxhHunaU1zVz5AQSyWGgPRdKE77NtZKChmYLLF4L2Q38C1tayXWD",
     "verified": true,
     "flags": []
    },
    {
     "mint": "2akXpuyFXAVN5YofZpZMfBp2Vxognpmv9NooBMuHpump",
     "symbol": "ELON",
     "cost_usd": 584.8,
     "proceeds_usd": 0.0,
     "value_usd": 3.03,
     "profit_usd": -584.8,
     "multiple": 0.01,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1769741539,
     "last_trade_ts": 1769741539,
     "launched_ts": 1769727906,
     "first_buy_sig": "4sag59xKk4wa4xs2XGSzscL1z17bLg9XB3TB5Yvb5qTz2d7ngeZgiFggKydzdRfnha9cmz2tBDQJ2nVYpMJ2LZs7",
     "verified": true,
     "flags": []
    },
    {
     "mint": "Hoi9Lo8s2PP7EM9mv9bZjQ3aSB7ijyS238sTqQjbpump",
     "symbol": "clawd",
     "cost_usd": 1112.63,
     "proceeds_usd": 164.85,
     "value_usd": 0.0,
     "profit_usd": -947.78,
     "multiple": 0.15,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1769361513,
     "last_trade_ts": 1769491798,
     "launched_ts": 1764713075,
     "first_buy_sig": "87LjMd4g2hLgAAe2rdjvQTzWpPexLVqVmBKgmvTVxhVJEbaGi4p3tp3BLpgy1r9ZtEFXkpw7KLXLxzNmoKjiqoP",
     "verified": false,
     "flags": []
    },
    {
     "mint": "GdCN7rQA5egc8SU2Bc2kKB2kMwELneQZJVSt8gGBpump",
     "symbol": "CAGE",
     "cost_usd": 4644.82,
     "proceeds_usd": 1481.35,
     "value_usd": 0.0,
     "profit_usd": -3163.47,
     "multiple": 0.32,
     "buys": 2,
     "sells": 2,
     "first_buy_ts": 1769280851,
     "last_trade_ts": 1769614235,
     "launched_ts": 1766437080,
     "first_buy_sig": "2SaXca8JyAGX94JXcXnWETf4nroFRM7zWugWxYwtUBxtSpWEtGk1KaFbaYbvHzpSAtjPEwDjX44M6CM4A1thhveP",
     "verified": false,
     "flags": []
    },
    {
     "mint": "FbmmdcCYHL7WETG89xtWmNFMzQAaQ8Zs9NXVbimibonk",
     "symbol": "DONT",
     "cost_usd": 1310.33,
     "proceeds_usd": 1130.7,
     "value_usd": 0.0,
     "profit_usd": -179.63,
     "multiple": 0.86,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1769089626,
     "last_trade_ts": 1769089897,
     "launched_ts": 1769088807,
     "first_buy_sig": "5zrNM6Nq5d9R4KKRoqsc1jyGj9gmcVMckDW1WZNEgmdqzzYp1VisofGKyKyPxdCKzspuc6ShSqbqosCMkirkqH6N",
     "verified": true,
     "flags": []
    },
    {
     "mint": "97DDKmdqUcdU5EViLYuWydBE72W9inSbJVmN62GyBAGS",
     "symbol": "TIME",
     "cost_usd": 788.92,
     "proceeds_usd": 319.18,
     "value_usd": 0.0,
     "profit_usd": -469.74,
     "multiple": 0.4,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1769074580,
     "last_trade_ts": 1769077025,
     "launched_ts": 1769073387,
     "first_buy_sig": "5sFFa4eamktsRtZy51RF2jcyxUxGY4cpKdJAxr6jwA1wg1xV72JjYiHjzWwrMEFgTRbHCCb7kQDrThi41i23UAGi",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5dxdLpp7epQ9hEY14KUtYa8Bj4kb1ebiovyyUyDkbonk",
     "symbol": "",
     "cost_usd": 1930.65,
     "proceeds_usd": 0.0,
     "value_usd": 35.93,
     "profit_usd": -1930.65,
     "multiple": 0.02,
     "buys": 2,
     "sells": 0,
     "first_buy_ts": 1768984916,
     "last_trade_ts": 1769099696,
     "launched_ts": null,
     "first_buy_sig": "4mk2aWgcAMRmzgGMbQkm23rZ6TxiHp1w2w9EmSRGT4UNiJEfUH6LrbCuQVB8KGEMWJFyN2WXQmT5ZAaVyrfepU3T",
     "verified": false,
     "flags": []
    },
    {
     "mint": "3TJUJpL5mzKejdo5H9T9Ky9PUoWz68bbJBXNC9DNzoKd",
     "symbol": "",
     "cost_usd": 138.95,
     "proceeds_usd": 50.01,
     "value_usd": 0.0,
     "profit_usd": -88.94,
     "multiple": 0.36,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1768845042,
     "last_trade_ts": 1768845068,
     "launched_ts": null,
     "first_buy_sig": "5CPmkNrVUmZXTBHuZLL6syi2oMrXt8ADTZk3QfYLDJyKS4W76mRpKs5JWALaqRPHXGCpA1aTdsj6a2CCiUUsgeVb",
     "verified": false,
     "flags": []
    },
    {
     "mint": "pEFXyeSojRuKumvhP7nRhH73NPjP6VxQrAhktERpump",
     "symbol": "",
     "cost_usd": 1433.28,
     "proceeds_usd": 324.11,
     "value_usd": 0.0,
     "profit_usd": -1109.16,
     "multiple": 0.23,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1768759644,
     "last_trade_ts": 1768760036,
     "launched_ts": null,
     "first_buy_sig": "2zSthp6V3kzPDubaUM5ApTMRaomJPgRcNkG4o8gnSNaFCfCMbLd465zLJRKbMFN3sm6Q1wHW2aUJxiSrsfFBRCDd",
     "verified": false,
     "flags": []
    },
    {
     "mint": "BFuy9AJYKekZ2hik7b5mPhsunGscegi9vPY2bwzzBAGS",
     "symbol": "",
     "cost_usd": 1153.65,
     "proceeds_usd": 2161.89,
     "value_usd": 0.0,
     "profit_usd": 1008.24,
     "multiple": 1.87,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1768584701,
     "last_trade_ts": 1768937540,
     "launched_ts": null,
     "first_buy_sig": "39wfR8frhLEGjtQL9sPCgMMc6H77tygVxRtZy3dhuK4zYRHRZ1ntCS6dyDCqGw2uP8y66gxxaxD9hoTGAWSTxsBZ",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EFRvptRDbmaDKEt8vk82Q3EoU9ZLYBh215zHQn4jBAGS",
     "symbol": "",
     "cost_usd": 288.99,
     "proceeds_usd": 62.7,
     "value_usd": 0.0,
     "profit_usd": -226.28,
     "multiple": 0.22,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1768584513,
     "last_trade_ts": 1769065768,
     "launched_ts": null,
     "first_buy_sig": "orUEXsCPSVJAmvU288CFTUdiNtFB3wuBWFGXZkpCHXWjtHaFTspfjFMePwvsMCVBvDCEXQoLqi9pWswtyAcFcME",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5gJTrQ4kxTzJkt6aeLupUvkQv6dcXuGJJo6yTaeFpump",
     "symbol": "",
     "cost_usd": 2924.73,
     "proceeds_usd": 1721.49,
     "value_usd": 0.0,
     "profit_usd": -1203.24,
     "multiple": 0.59,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1768369510,
     "last_trade_ts": 1768372869,
     "launched_ts": null,
     "first_buy_sig": "5ry4QTa6uGW97siVyeSveRJD9rki3KoZD5fBYh8Am3FnArrndxYzee9Dr8io8WF2Z1pXdtQriVSHFrnReapXn4RV",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5YQsa8Q1LXSvwhp58PBAgFBtYSGFEQgC8ARymMgMbonk",
     "symbol": "",
     "cost_usd": 858.81,
     "proceeds_usd": 79.5,
     "value_usd": 0.0,
     "profit_usd": -779.31,
     "multiple": 0.09,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1768184894,
     "last_trade_ts": 1769065791,
     "launched_ts": null,
     "first_buy_sig": "2fWiunq7G7AmGRUHKFUUB9d3zAT3z6PQLTRQxGx8N3XarhBoG8mL3X7GhzQo1V5HgT3u5ZoeBZwqakD4eHRqMFeD",
     "verified": false,
     "flags": []
    },
    {
     "mint": "68NUXej3KsDLB8LkhGE6eCYuiQHjqnes6LJZqQuSpump",
     "symbol": "",
     "cost_usd": 284.92,
     "proceeds_usd": 64.17,
     "value_usd": 0.0,
     "profit_usd": -220.75,
     "multiple": 0.23,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1768172835,
     "last_trade_ts": 1768173016,
     "launched_ts": null,
     "first_buy_sig": "uYeUawqvEJpGeVjWC3ATR7VSTUVR4QnSkpxrWuTELzM8nzcXdM6c3mPicbqZ1HnpJWK4CqPk1bcHewNbDCER7pM",
     "verified": false,
     "flags": []
    },
    {
     "mint": "54mRH2CQuhECuo8HmEWFfA1StLFB3srx6ZRiPCEUBAGS",
     "symbol": "",
     "cost_usd": 281.01,
     "proceeds_usd": 88.49,
     "value_usd": 0.0,
     "profit_usd": -192.53,
     "multiple": 0.31,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1768146995,
     "last_trade_ts": 1768156525,
     "launched_ts": null,
     "first_buy_sig": "jCxmH4hpCNV5tDrWTL1wNhgqmo47LVobQttgAuDQWBs2oXdCtjanMTy7LusWUa5szca6KjyroB4HcCon3zkt32x",
     "verified": false,
     "flags": []
    },
    {
     "mint": "8hE7oWUhhJcFCkFRK6UiceCtT1f1nAFcx7ZzA3nXio5b",
     "symbol": "",
     "cost_usd": 411.14,
     "proceeds_usd": 243.53,
     "value_usd": 0.0,
     "profit_usd": -167.61,
     "multiple": 0.59,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1767820989,
     "last_trade_ts": 1767821592,
     "launched_ts": null,
     "first_buy_sig": "597xgxFiresxWYWu9F8rGDxMNmREC7Ze7cBT7Enkg8ctv9ZQAuV8yr2uZFrGezVUqGTonyqsxCskdqCKyZ6EcxJ6",
     "verified": false,
     "flags": []
    },
    {
     "mint": "CY1P83KnKwFYostvjQcoR2HJLyEJWRBRaVQmYyyD3cR8",
     "symbol": "",
     "cost_usd": 5414.48,
     "proceeds_usd": 4281.13,
     "value_usd": 0.0,
     "profit_usd": -1133.35,
     "multiple": 0.79,
     "buys": 2,
     "sells": 2,
     "first_buy_ts": 1767782400,
     "last_trade_ts": 1767852094,
     "launched_ts": null,
     "first_buy_sig": "559fiPFaxwLCRVX7TgPFkiWhficuZPdvJEw5RiQKDqEVj7qrr75QqdBSgZbdrom7GqwQTUTuomVTRTCq1fj5eKpQ",
     "verified": true,
     "flags": []
    },
    {
     "mint": "8QW2KcH4T7D3JQrBXt9f3n9sRnihgYuXaRMjW7VBpump",
     "symbol": "",
     "cost_usd": 214.05,
     "proceeds_usd": 125.44,
     "value_usd": 0.0,
     "profit_usd": -88.62,
     "multiple": 0.59,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1767758892,
     "last_trade_ts": 1769065812,
     "launched_ts": null,
     "first_buy_sig": "5EASNkHovg7ASRugFXWmihNFFJbZtohXid3X3usDp9c2CV9i2MnfDgppNA1xtJTQNSq3i2HU2Y7AJDaxXYj6DxhJ",
     "verified": false,
     "flags": []
    },
    {
     "mint": "4b3QE69UsxLWJJ1jovadMcB5mTKahPphyPFoEJk5pump",
     "symbol": "",
     "cost_usd": 225.75,
     "proceeds_usd": 0.0,
     "value_usd": 19.85,
     "profit_usd": -225.75,
     "multiple": 0.09,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1767758842,
     "last_trade_ts": 1767758842,
     "launched_ts": null,
     "first_buy_sig": "43FXoDMpSciy17XTMb8Qep9BbdRzdcMnrF6sFYJpb6zqMsh4MwQw7EQk2cUh95e4ZMPoA28tw9nUbgnuFCsTs9R7",
     "verified": false,
     "flags": []
    },
    {
     "mint": "Ecv1NVMfYSUW3YQ48siC8s7mdrvqp2syHWGi1rDdBAGS",
     "symbol": "",
     "cost_usd": 142.16,
     "proceeds_usd": 103.07,
     "value_usd": 0.0,
     "profit_usd": -39.09,
     "multiple": 0.73,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1767758741,
     "last_trade_ts": 1769065836,
     "launched_ts": null,
     "first_buy_sig": "35ALRUvxL2DkwzvEWyBvNaNLEUVBcbX7mh9ohEpioF6pYtRfsxtpvtZ4ReyjGiGiwa9Wx9APUbh9Q5DPcjdaaNUy",
     "verified": false,
     "flags": []
    },
    {
     "mint": "HWUgLFJRBUfwJYLr6dq3re3JhDXJvEMwDCXMAj2Ubonk",
     "symbol": "",
     "cost_usd": 280.29,
     "proceeds_usd": 377.05,
     "value_usd": 0.0,
     "profit_usd": 96.75,
     "multiple": 1.35,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1767696508,
     "last_trade_ts": 1767801999,
     "launched_ts": null,
     "first_buy_sig": "caAquzL7At2nzk5Hr4jLJNDLD2Vu8GBbt45pgVvtEFBH6iPziPB2fAgmxuDu4mJEPkp9u7trPxXqb1AdYCYsvvm",
     "verified": false,
     "flags": []
    },
    {
     "mint": "8rToZDMKsmBH1M95Gejaa8CUKz1GuqgBpg74ibaZpump",
     "symbol": "",
     "cost_usd": 422.08,
     "proceeds_usd": 76.49,
     "value_usd": 0.0,
     "profit_usd": -345.59,
     "multiple": 0.18,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1767677909,
     "last_trade_ts": 1767782346,
     "launched_ts": null,
     "first_buy_sig": "4ci7WvwqHTwBK77HEFpF8ZsBrhQbi7t8Cfow8Pu2sCWwBHwkTNEPzSaovXBChXQ7ActgGEJ2DCSU2YZ8nzKEpReQ",
     "verified": false,
     "flags": []
    },
    {
     "mint": "7gASrhXxE5u2oLASrAsZh3SAJrgSjKhb4qTe3FsqHTKb",
     "symbol": "",
     "cost_usd": 685.22,
     "proceeds_usd": 3429.76,
     "value_usd": 0.0,
     "profit_usd": 2744.54,
     "multiple": 5.01,
     "buys": 1,
     "sells": 3,
     "first_buy_ts": 1767606425,
     "last_trade_ts": 1769280938,
     "launched_ts": null,
     "first_buy_sig": "32oBvk157Kw3cmyx6Wy1VF7Mr6ZdXioF6EFXg1UwRCULDc2cMoSEkq3z5GBq58VEJs1JQM7qxm2cEGkYApy6ZmB9",
     "verified": false,
     "flags": []
    },
    {
     "mint": "21vytyRi8q7VbFiDPLTpm63RDxMJtMffPhmKNT8qpump",
     "symbol": "",
     "cost_usd": 623.83,
     "proceeds_usd": 456.55,
     "value_usd": 0.0,
     "profit_usd": -167.28,
     "multiple": 0.73,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1767044739,
     "last_trade_ts": 1767044803,
     "launched_ts": null,
     "first_buy_sig": "4viGEJFcsFp8oZbTLTaXPdafrmrMRhgeCHNmUoH7cm3BBW3sWZRyrWU1fdnipeoBuUvzgPeEwMJF3TfbZZD2Rx5S",
     "verified": false,
     "flags": []
    },
    {
     "mint": "AE8iYrePNPn7K3vku8Dk33PvzmgwgScS2sxiEWHKbttr",
     "symbol": "",
     "cost_usd": 622.89,
     "proceeds_usd": 0.0,
     "value_usd": 44.18,
     "profit_usd": -622.89,
     "multiple": 0.07,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1767040078,
     "last_trade_ts": 1767040078,
     "launched_ts": null,
     "first_buy_sig": "2U3fVfj8yV1x9w5o8UFTh65ZV6KCmBRRRaTE1JTzF8AjVKRB5rAhhVoXQUmnpFbyzUtZCsqTXLE4pTJVt3S6PXe9",
     "verified": false,
     "flags": []
    },
    {
     "mint": "JCeoBX79HfatfaY6xvuNyCHf86hwgkCCWDpEycVHtime",
     "symbol": "toly",
     "cost_usd": 630.2,
     "proceeds_usd": 0.0,
     "value_usd": 179.82,
     "profit_usd": -630.2,
     "multiple": 0.29,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1766936238,
     "last_trade_ts": 1766936238,
     "launched_ts": 1740455212,
     "first_buy_sig": "HiMDpLhY5W33WZjw57HNVmQJ2rT5YjQ7mKBqRHFWu9aWi7DBQcXE9DUs9W7oXS8X52BjC14SUMNXG5fdRDRV65J",
     "verified": true,
     "flags": []
    },
    {
     "mint": "ALxGQbr4rzV6UqEvHbeHUwBKuoguh5nWsMb5nmzRreoH",
     "symbol": "",
     "cost_usd": 742.37,
     "proceeds_usd": 461.69,
     "value_usd": 0.0,
     "profit_usd": -280.68,
     "multiple": 0.62,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1766781370,
     "last_trade_ts": 1769711476,
     "launched_ts": null,
     "first_buy_sig": "31Xy2kbojnKCTzp9aaeQ8B6nhQNBU8taJRjAfyNs8P5izRDTZmR479yri7GNur8GwbMXUHVqdwyBnsW9vF8TGCEj",
     "verified": false,
     "flags": []
    },
    {
     "mint": "4iVXoa1zeaQT7ySV86YNKfxP4QhDiicYrvZAUmBABAGS",
     "symbol": "",
     "cost_usd": 246.52,
     "proceeds_usd": 0.0,
     "value_usd": 48.17,
     "profit_usd": -246.52,
     "multiple": 0.2,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1766567346,
     "last_trade_ts": 1766567346,
     "launched_ts": null,
     "first_buy_sig": "4jmk94ASA3DPTTpTBod6AeR5UVPAkYL9sgK2L5fAjBnYhgou5cAH6sLCSELnrWWyMSJQfLx49Lamxa42C69RPtAU",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EfbzT4kuMLNpwQExZkrKyMaF5Cf8g1DaMeFgmQq3pump",
     "symbol": "",
     "cost_usd": 625.24,
     "proceeds_usd": 65.3,
     "value_usd": 0.0,
     "profit_usd": -559.94,
     "multiple": 0.1,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1766268667,
     "last_trade_ts": 1766457102,
     "launched_ts": null,
     "first_buy_sig": "5dLViD2ay4Cw7LgX1tR13wvnBLsXEuBJ11waP2DDPhoetBDk2KTWxteiBZgQ7WJ6wyVeevBzA8FYuHc1xUpmA7e3",
     "verified": false,
     "flags": []
    },
    {
     "mint": "8mrQ79gY5E9Kw9gaf5jp9uk74Xz8dkXaaTMg8W3Kpump",
     "symbol": "",
     "cost_usd": 894.14,
     "proceeds_usd": 95.0,
     "value_usd": 0.0,
     "profit_usd": -799.14,
     "multiple": 0.11,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1766259849,
     "last_trade_ts": 1766290812,
     "launched_ts": null,
     "first_buy_sig": "4EDncrYG6Gs8B8ZawJSRuwkJLdDQPADwyPTH6597Q5ABgT1cn5PXyiBPDQCNTJs9KRcCR51nSin3cnCq2E8rEJ2p",
     "verified": false,
     "flags": []
    },
    {
     "mint": "9TRJzEn3sXs4BwwiVDxadoyhxCnC4Um4b4hjGDmmpump",
     "symbol": "",
     "cost_usd": 446.83,
     "proceeds_usd": 46.42,
     "value_usd": 0.0,
     "profit_usd": -400.4,
     "multiple": 0.1,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1766258281,
     "last_trade_ts": 1767948334,
     "launched_ts": null,
     "first_buy_sig": "3CjVhroW5diqD7Tke7yPARPVxXRWTRds1stUf9yWMH5QLokCDQHqJkAxc6jht9bL6XCXGEV2GPrqngvqcC3pei5b",
     "verified": false,
     "flags": []
    },
    {
     "mint": "9Ec6Mustc6GTGuthKTm315Gpw4RxygbPfE8CNMT3pump",
     "symbol": "",
     "cost_usd": 255.6,
     "proceeds_usd": 0.0,
     "value_usd": 77.21,
     "profit_usd": -255.6,
     "multiple": 0.3,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1766152736,
     "last_trade_ts": 1766152736,
     "launched_ts": null,
     "first_buy_sig": "3kVQQBGDuKZ25CVqaSeu4vaqmrCrCKfZYiFtYqAS2WTSJiZ4LHgZCEfRjbM2L8YaGDigRFxV7AYPHwiGtcsa2evW",
     "verified": false,
     "flags": []
    },
    {
     "mint": "4KZuzyczXqSp37gNpgrhqqPxHqZ69N4VF7bM9YABBAGS",
     "symbol": "",
     "cost_usd": 1482.77,
     "proceeds_usd": 0.0,
     "value_usd": 0.0,
     "profit_usd": -1482.77,
     "multiple": 0.0,
     "buys": 4,
     "sells": 0,
     "first_buy_ts": 1766000784,
     "last_trade_ts": 1766002705,
     "launched_ts": null,
     "first_buy_sig": "5Eh8vLdrumeNSuFSSzY29HkwSDMe6nmEoq3AqsWctaLwUkqt5cm16sPgXunht4LcYzqpirbirsdr8gugvKFMNNND",
     "verified": false,
     "flags": []
    },
    {
     "mint": "Aq2j8Rc1ipxWZdFZpmaByg5av132wZJnfQoYHvuKTRND",
     "symbol": "",
     "cost_usd": 1278.53,
     "proceeds_usd": 907.31,
     "value_usd": 0.0,
     "profit_usd": -371.21,
     "multiple": 0.71,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1765869819,
     "last_trade_ts": 1765871518,
     "launched_ts": null,
     "first_buy_sig": "GFZ1ffawppHXepyUWgjEnXe3kFKf2GVQ6SwTVjPnARdokntke2GfUczVarmgcNMB4XyG1qMLCc6vu82iHAVpbcN",
     "verified": false,
     "flags": []
    },
    {
     "mint": "8Y5MwnUM19uqhnsrFnKijrmn33CmHBTUoedXtTGDpump",
     "symbol": "",
     "cost_usd": 4384.36,
     "proceeds_usd": 0.0,
     "value_usd": 52.17,
     "profit_usd": -4384.36,
     "multiple": 0.01,
     "buys": 7,
     "sells": 0,
     "first_buy_ts": 1765709196,
     "last_trade_ts": 1767995255,
     "launched_ts": null,
     "first_buy_sig": "4prCjXTxm485PxfbNjZZuWPP9xCxJN7JpQVCyMKP1mvfhBjbeb8BN1tux3pYgadBaT29RV5wwEHxQy87AE1uMNgP",
     "verified": false,
     "flags": []
    },
    {
     "mint": "4AcgHrnoTuz7asFqxU9yfp9AYrXvzdMUSFD6DHNQpump",
     "symbol": "",
     "cost_usd": 270.53,
     "proceeds_usd": 40.83,
     "value_usd": 0.0,
     "profit_usd": -229.7,
     "multiple": 0.15,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1765697250,
     "last_trade_ts": 1765708130,
     "launched_ts": null,
     "first_buy_sig": "3q734ovCCpmtMzhQa33J42FejA7Y7TovKnP23AppN9dH9a5c6KXb8nZGAghtzYVSH7AQ1gxfYspJJQEXaoo5TsTC",
     "verified": false,
     "flags": []
    },
    {
     "mint": "4z7secBe41i5Svtotp4k2FsjMVV6xykEVnrD4kdFpump",
     "symbol": "",
     "cost_usd": 1217.91,
     "proceeds_usd": 0.0,
     "value_usd": 90.66,
     "profit_usd": -1217.91,
     "multiple": 0.07,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1765619968,
     "last_trade_ts": 1765619968,
     "launched_ts": null,
     "first_buy_sig": "5tdMVK2XNen5afCVNyJvB7QyssLu1bLbHFNWipd6yNDpzfYHycR6Ua3mC7DahkX8PELzbtphbFUqmPLJrauFfK7L",
     "verified": false,
     "flags": []
    },
    {
     "mint": "8maoRaiRCiqsU3vPjNUGBPmLfuFpJGe2gnSvqKCLpump",
     "symbol": "",
     "cost_usd": 665.39,
     "proceeds_usd": 835.71,
     "value_usd": 0.0,
     "profit_usd": 170.32,
     "multiple": 1.26,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1765572833,
     "last_trade_ts": 1765688389,
     "launched_ts": null,
     "first_buy_sig": "5w82idKZdja5LN15Tnciou66v5AKTehNbq9o6UFqe4bzLwjqfhdVc33tfEfWa8gJofRMDpnHamVgSkGFdtK3XDGe",
     "verified": false,
     "flags": []
    },
    {
     "mint": "7ea3ifsARjj2TeuPgScj5fNENpVodU4vXrA8yQcH8FK2",
     "symbol": "",
     "cost_usd": 1395.95,
     "proceeds_usd": 523.23,
     "value_usd": 0.0,
     "profit_usd": -872.71,
     "multiple": 0.37,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1765518110,
     "last_trade_ts": 1765554890,
     "launched_ts": null,
     "first_buy_sig": "3jozRhp9Yz5cgXhyaAUJTbpgQ8iwWAGcQZrgRzzDJLukg5sDrMNpK8r9foHbpZ4tirN3guaG7QqPgvbxYAtm4Frb",
     "verified": false,
     "flags": []
    },
    {
     "mint": "HSierbs7XspCMK8fUgCin9p4mC1yvsLbvW4usgz3pump",
     "symbol": "",
     "cost_usd": 1357.1,
     "proceeds_usd": 158.1,
     "value_usd": 0.0,
     "profit_usd": -1199.0,
     "multiple": 0.12,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1765482925,
     "last_trade_ts": 1765688397,
     "launched_ts": null,
     "first_buy_sig": "5B2UXBTRzgfou2wAfmAbiXY5MdTUwqUy6wXSdjsGDtS83hWtrhtoNWmuvR2tCkQaFDYV5KH9QAroiSXoRyvwurRL",
     "verified": false,
     "flags": []
    },
    {
     "mint": "46xkeTGs3drJE2FTSf1ASnd5SRwVGmF8EzSPUmuipump",
     "symbol": "",
     "cost_usd": 586.95,
     "proceeds_usd": 0.0,
     "value_usd": 34.4,
     "profit_usd": -586.95,
     "multiple": 0.06,
     "buys": 2,
     "sells": 0,
     "first_buy_ts": 1764877547,
     "last_trade_ts": 1764877560,
     "launched_ts": null,
     "first_buy_sig": "3jTbpKrK4jozwbiJiNu2yRLgecFWz3v5TLGMcQwWCLnqh3gQ2pdB9TPfdExzdSCt1B92wfQShVDHcn3vnjXt4As2",
     "verified": false,
     "flags": []
    },
    {
     "mint": "J4vHj6t6GNtLyGGTUHNkBgJ4dhKHX3N1GntXCUypump",
     "symbol": "",
     "cost_usd": 145.08,
     "proceeds_usd": 41.19,
     "value_usd": 0.0,
     "profit_usd": -103.89,
     "multiple": 0.28,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1764876982,
     "last_trade_ts": 1764877064,
     "launched_ts": null,
     "first_buy_sig": "545zva9wm1gPGgiigDxwyhAJjjXdQSYddnp3eHQ2gy487QrqAc9SqYAAZrMmCsVcbhWo3PJBZAEiNQXaTfKQJegb",
     "verified": false,
     "flags": []
    },
    {
     "mint": "DLGRpmkMGr7J4KD1xR5x2XjaGeQH64PLFQkyxNNSpump",
     "symbol": "TCG",
     "cost_usd": 1876.89,
     "proceeds_usd": 5525.44,
     "value_usd": 817.72,
     "profit_usd": 3648.55,
     "multiple": 3.38,
     "buys": 2,
     "sells": 7,
     "first_buy_ts": 1764613109,
     "last_trade_ts": 1790961308,
     "launched_ts": 1764611329,
     "first_buy_sig": "2j4v69KetLmCKptnxm3BVCmXeiANAfgLHwChAuM5DXdBSYMHMMpuQTQkrhVSUy8izBXTN2485daCYGjtqwoMLDyv",
     "verified": true,
     "flags": []
    },
    {
     "mint": "DwEsTivDimbExt2z6SxDoJAuTJX3F23frK5cHAQHpump",
     "symbol": "",
     "cost_usd": 140.32,
     "proceeds_usd": 54.27,
     "value_usd": 0.0,
     "profit_usd": -86.05,
     "multiple": 0.39,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1764088615,
     "last_trade_ts": 1764876303,
     "launched_ts": null,
     "first_buy_sig": "3XVsu49G6aUhSHwFJYuFuRkUNYDDbwigutAhnqbZDTTqVAsjSBv65oVPSh8FE78JL8RG6MEicR12HnyhaH9o2Nz",
     "verified": false,
     "flags": []
    },
    {
     "mint": "4nswj3o1Lo9iWYvvRJxUD8vbCy9ay7QQoXYcncHNbonk",
     "symbol": "SPSC",
     "cost_usd": 2791.67,
     "proceeds_usd": 2863.81,
     "value_usd": 0.0,
     "profit_usd": 72.15,
     "multiple": 1.03,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1764014951,
     "last_trade_ts": 1764259848,
     "launched_ts": 1762362750,
     "first_buy_sig": "5kYmmjg8KdobBEWN65mpwSqgX2UozMWEXabhs4oHVWLdY4abZ7Rej6Ymrwkm6aV4oE6ikeRSJJvwJX8BJfUn9xs3",
     "verified": true,
     "flags": []
    },
    {
     "mint": "GoPs87gKxB9LHTyTgNZu4n2KbJE67AtWBP7fB1gkpump",
     "symbol": "",
     "cost_usd": 278.97,
     "proceeds_usd": 0.0,
     "value_usd": 0.0,
     "profit_usd": -278.97,
     "multiple": 0.0,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1764011229,
     "last_trade_ts": 1764011229,
     "launched_ts": null,
     "first_buy_sig": "5jbgVDd6ebsyf3wbsNbnqBj1fLBsFGQH4UbREPBKcdmFe47LzMWnMQHZczWXSqdexaXRqF6XYx6YAyiYE5bQmoGR",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5zCETicUCJqJ5Z3wbfFPZqtSpHPYqnggs1wX7ZRpump",
     "symbol": "SPARK",
     "cost_usd": 8721.87,
     "proceeds_usd": 0.0,
     "value_usd": 212.56,
     "profit_usd": -8721.87,
     "multiple": 0.02,
     "buys": 5,
     "sells": 0,
     "first_buy_ts": 1763885717,
     "last_trade_ts": 1764493657,
     "launched_ts": 1754380539,
     "first_buy_sig": "2GaBiuubS14AQUjgUBVXA4gMYcqG1sYhw261k4hmhvHXvsHUdXcutPz2stYUgD5fjJ5XB35x2WZWXS5ra3zmH2gs",
     "verified": true,
     "flags": []
    },
    {
     "mint": "H5b4iYiZYycr7fmQ1dMj7hdfLGAEPcDH261K4hugpump",
     "symbol": "MONEROCHAN",
     "cost_usd": 3866.16,
     "proceeds_usd": 2833.35,
     "value_usd": 0.0,
     "profit_usd": -1032.8,
     "multiple": 0.73,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1763756833,
     "last_trade_ts": 1763959116,
     "launched_ts": 1762472580,
     "first_buy_sig": "3bv2GzFNFsHdysHpM8isnHBP2vAALjRCJHK9YKRxksZBwPe9Yi8fgZTvE61VZreiBasovW3QSYWgTr7nC5sn3wRd",
     "verified": true,
     "flags": []
    },
    {
     "mint": "7S3qpfB7Np2PtTCUd9CNXPh5XeQQuzsbVKzG1Xcgpump",
     "symbol": "",
     "cost_usd": 493.14,
     "proceeds_usd": 31.27,
     "value_usd": 0.0,
     "profit_usd": -461.87,
     "multiple": 0.06,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1762876130,
     "last_trade_ts": 1764876197,
     "launched_ts": null,
     "first_buy_sig": "5Kf4pLzPhnUYmcAAtsKNQNp9J56HbSVtBCN8JTFtoHbrfEXGqrzZr52N9Ra7uP4b15KgxyahAqFtPp25pULP8vzL",
     "verified": false,
     "flags": []
    },
    {
     "mint": "CARDSccUMFKoPRZxt5vt3ksUbxEFEcnZ3H2pd3dKxYjp",
     "symbol": "CARDS",
     "cost_usd": 50.0,
     "proceeds_usd": 20.07,
     "value_usd": 0.0,
     "profit_usd": -29.93,
     "multiple": 0.4,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761795719,
     "last_trade_ts": 1764876513,
     "launched_ts": 1756493686,
     "first_buy_sig": "5QtZ34t2UuDmxBTKAS3kPoEP6mUrE5ihjSATmU1wNsoG33HvGQxeRQXghdSkjhjTXE9gJhkyPESmAf77A4tqs7Ax",
     "verified": true,
     "flags": []
    },
    {
     "mint": "BP6TzXdtpgVF9qngTPkEPKUBruiPpPgepDzHAaXCYbCu",
     "symbol": "",
     "cost_usd": 390.79,
     "proceeds_usd": 23.79,
     "value_usd": 0.0,
     "profit_usd": -367.0,
     "multiple": 0.06,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761417437,
     "last_trade_ts": 1764876225,
     "launched_ts": null,
     "first_buy_sig": "5LJtikD85vzeeoYi4iEzrTXos2jtxoAN7irErXS7q1XpfGe7kzHQDHUzGjJbfvVPFhqLbU1Eimfc2QGAsJQuboFs",
     "verified": false,
     "flags": []
    },
    {
     "mint": "C64cB3Ji5RgyeLz3YQmbYTzWRQ2w8X3jxW1B9V7MpxjC",
     "symbol": "",
     "cost_usd": 3029.92,
     "proceeds_usd": 4302.17,
     "value_usd": 0.0,
     "profit_usd": 1272.25,
     "multiple": 1.42,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1760460417,
     "last_trade_ts": 1760467397,
     "launched_ts": null,
     "first_buy_sig": "4QZaJwUmWxnuvsehSZsWEJ3cqvW2dMKra7SayN9vwQRfBGwVFbXXwDM6FENaDJQzvaHgMfa8XnpHtXDHA73Bo43N",
     "verified": false,
     "flags": []
    },
    {
     "mint": "J5FjmgpTGSMX4s3prqW4unRohCDLiQ7FU7LnVokXpump",
     "symbol": "",
     "cost_usd": 1189.1,
     "proceeds_usd": 673.4,
     "value_usd": 0.0,
     "profit_usd": -515.7,
     "multiple": 0.57,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1759766560,
     "last_trade_ts": 1759767482,
     "launched_ts": null,
     "first_buy_sig": "2eenuNfAmjVt3DvrvfLvx1Hn5ujf2Pk8HgE2BmrRb1Wysy1A4LaGk4J6xVwr4BQUkCgwAnEwGDHeiXF1RUsR8iMg",
     "verified": false,
     "flags": []
    },
    {
     "mint": "HcrWkcgVMuS9D6vS6WfjynKuH7ud4ZykB7ASq2dyN4ks",
     "symbol": "",
     "cost_usd": 3187.07,
     "proceeds_usd": 0.0,
     "value_usd": 126.09,
     "profit_usd": -3187.07,
     "multiple": 0.04,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1759518081,
     "last_trade_ts": 1759518081,
     "launched_ts": null,
     "first_buy_sig": "5FRAVkj91VwreBJnTsavc9JdggCceiVfY5xKJSGHKX3umUjkPmCCv1dGrLPs9RLB3M19K44Qbe9Ry4K6s8kha8kB",
     "verified": false,
     "flags": []
    },
    {
     "mint": "Eg2ymQ2aQqjMcibnmTt8erC6Tvk9PVpJZCxvVPJz2agu",
     "symbol": "PUMPCADE",
     "cost_usd": 1694.44,
     "proceeds_usd": 55989.75,
     "value_usd": 0.0,
     "profit_usd": 54295.31,
     "multiple": 33.04,
     "buys": 2,
     "sells": 17,
     "first_buy_ts": 1758701379,
     "last_trade_ts": 1776189504,
     "launched_ts": 1758413209,
     "first_buy_sig": "3WozjUn2EfBfNqnkY6sgxSv1VFpRLKVtJhVtJiz7RVbe3ExKMKx7DrXfuSUMJ1ebW8TW2AAyqmXMdqKgoPfgoHkm",
     "verified": true,
     "flags": []
    },
    {
     "mint": "GS3pHMUtYSu5PPuDFey74frkiRQhPdvx8jEeN6Qzbonk",
     "symbol": "",
     "cost_usd": 1245.77,
     "proceeds_usd": 138.46,
     "value_usd": 0.0,
     "profit_usd": -1107.31,
     "multiple": 0.11,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1758183034,
     "last_trade_ts": 1758701341,
     "launched_ts": null,
     "first_buy_sig": "4VhB6pzFkQrLJL6yb5ySsHekx9Y6idG5DUUSWoTCDGLYQuT8PfuTN5MZ4kecjipfrFKNXPkVvFtwWu3r73TX2o8x",
     "verified": false,
     "flags": []
    }
   ]
  },
  {
   "wallet": "F1a7cR49s7VsKz8XGanFBfsbNE2M91hgKkkDhDjv44w6",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #7 @airtightfish ($305.6k PnL, 216 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 194,
    "judged": 194,
    "open": 0,
    "gems": 1,
    "wins_min_multiple": 4,
    "losses": 144,
    "min_multiple": 0.0,
    "median_multiple": 0.7,
    "best_multiple": 56.11,
    "invested_usd": 2797096.3,
    "realized_usd": 11396.72,
    "gem_profit_usd": 55015.32,
    "hit_rate": 0.005,
    "unverified": 132,
    "tx_count": 2642
   },
   "reasons": [
    "1 winning trade(s) (5x+ on verified coins); needs 5",
    "190 trade(s) under 5x (worst 0.00x)",
    "132 trade(s) in coins Jupiter has not verified"
   ],
   "flags": [
    "sold $5,278 of coins it never bought (received by transfer): possible insider / dev-linked wallet",
    "1 weak trade(s) were coins sent to another wallet, so not necessarily real losses"
   ],
   "notes": [
    "1022 trade(s) placed through the Fomo app"
   ],
   "data_source": "helius",
   "gems": [
    {
     "mint": "LYLikzBQtpa9ZgVrJsqYGQpR3cC1WMJrBHaXGrQmeta",
     "symbol": "LOYAL",
     "cost_usd": 998.26,
     "proceeds_usd": 56013.58,
     "value_usd": 0.0,
     "profit_usd": 55015.32,
     "multiple": 56.11,
     "buys": 1,
     "sells": 4,
     "first_buy_ts": 1762487134,
     "last_trade_ts": 1763494766,
     "launched_ts": 1761174194,
     "first_buy_sig": "2DrW5fU7hAqnsEYTVgzFrdiRpHdmy9fHdNqXJMUVQGM8EYCTxgBaBjj7BVWjpE2WGHeoYXLVPhC2fr6BVAxAk5aJ",
     "verified": true,
     "flags": [
      "no liquidity (dead / rugged)"
     ]
    }
   ],
   "trades": [
    {
     "mint": "7SL2VnfYsChvog5oQY9Nmtqu1wceaMiQzWoqoLQpump",
     "symbol": "NIO",
     "cost_usd": 4000.0,
     "proceeds_usd": 3656.18,
     "value_usd": 0.0,
     "profit_usd": -343.82,
     "multiple": 0.91,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1796363851,
     "last_trade_ts": 1796490693,
     "launched_ts": 1792598306,
     "first_buy_sig": "2KnKWUDvrJhC98v9HTrZzj4Nks7DZS8ztpua9T2EhFVtwZpS3jF2ZkT6uiZLGcP4eQGmsHi6GMQjiB8RdCXzTNc2",
     "verified": true,
     "flags": []
    },
    {
     "mint": "Cbjr1Nvcay3QWDriyRKtokJ7V4PMknesGxeK8z7Zmeta",
     "symbol": "FUTARDIO",
     "cost_usd": 800.0,
     "proceeds_usd": 825.34,
     "value_usd": 0.0,
     "profit_usd": 25.34,
     "multiple": 1.03,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1794775412,
     "last_trade_ts": 1795192708,
     "launched_ts": 1772654190,
     "first_buy_sig": "3yEQtic2eRvpLNzQRQNUTANJQHmMZD8dZm3DGhgMFhCscApWSYoBzVK6rZZyWWTNnPq8BME95VUze2Zro3cShvH",
     "verified": true,
     "flags": []
    },
    {
     "mint": "BSwp4GjLnejXKqvmjueJmPXC7UZhNoF6RuMQJRpSmeta",
     "symbol": "",
     "cost_usd": 2000.0,
     "proceeds_usd": 1473.98,
     "value_usd": 0.0,
     "profit_usd": -526.02,
     "multiple": 0.74,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1794253854,
     "last_trade_ts": 1794559335,
     "launched_ts": null,
     "first_buy_sig": "5AQWXRtgYBzTAfAnpN7Z91ufd58wW3XQofAirx9CeC4GMWsZwuSMnwLTshA6tecaUTwitQSyJNN4HKM6z9kKuMt7",
     "verified": true,
     "flags": []
    },
    {
     "mint": "2obQEJURUTQGNVTdwqZQX3HaAAd78dzhPP1PHksvpump",
     "symbol": "",
     "cost_usd": 1000.0,
     "proceeds_usd": 0.0,
     "value_usd": 0.0,
     "profit_usd": -1000.0,
     "multiple": 0.0,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1793972755,
     "last_trade_ts": 1793972755,
     "launched_ts": null,
     "first_buy_sig": "sA1f6f7xCGKfQn3aZE3Ftzd5HP7hDBXmZ6u3FewCGbsQCTcQNuVmGCanXZTzJSEAa8oZFcYXWQmS2Vcr4BY2g9d",
     "verified": false,
     "flags": []
    },
    {
     "mint": "F2xQeTCTqnczXxXQaBWAfDpUnpxn4wQHRPSqvUYJpump",
     "symbol": "Impeach",
     "cost_usd": 1500.0,
     "proceeds_usd": 2614.37,
     "value_usd": 0.0,
     "profit_usd": 1114.37,
     "multiple": 1.74,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1793807698,
     "last_trade_ts": 1793905827,
     "launched_ts": 1793740688,
     "first_buy_sig": "22V4nvjnL9HD6EevD9KaPKcbe1BAhGdzi5JYnWLERAjAvV3Fx9RRGvZwew8MzwWsELmFEDCCNuK9aM9eJ92DHySX",
     "verified": false,
     "flags": []
    },
    {
     "mint": "GaBoXhERQ3vyV7d6zVPZafPuVcjnkVvhmPuFiVePAHWm",
     "symbol": "GABOX",
     "cost_usd": 2000.0,
     "proceeds_usd": 1269.19,
     "value_usd": 0.0,
     "profit_usd": -730.81,
     "multiple": 0.63,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1792781390,
     "last_trade_ts": 1793984763,
     "launched_ts": 1791811809,
     "first_buy_sig": "4Rpj2GV7FgSyWFg9iSpjWdR1iMQxam6vNzVMSkifTv1zFqPxcPoPzLpQdxNqwCaTp9Vh7wngpKjb7mf6ZtXzZWbj",
     "verified": false,
     "flags": []
    },
    {
     "mint": "CSocnzcRpgSCr1naKcNTieWZUxb6rABe45j844m7pump",
     "symbol": "Kimchi",
     "cost_usd": 40000.0,
     "proceeds_usd": 32084.61,
     "value_usd": 0.0,
     "profit_usd": -7915.39,
     "multiple": 0.8,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1792540352,
     "last_trade_ts": 1792554573,
     "launched_ts": 1792537216,
     "first_buy_sig": "5GUSwxxDeGj45yXsy8QS1sbr669LduSVJhSD1WjX2kWtU2NUpMJqAM9qDTH2Vie3DLAxPN5QNRUCGj9sa5yudzMW",
     "verified": false,
     "flags": []
    },
    {
     "mint": "E88uAELpQot8AqAqiejPcGZPkvrTj6amebm1xAkMUo8F",
     "symbol": "",
     "cost_usd": 1000.0,
     "proceeds_usd": 644.44,
     "value_usd": 0.0,
     "profit_usd": -355.56,
     "multiple": 0.64,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790991328,
     "last_trade_ts": 1790991462,
     "launched_ts": null,
     "first_buy_sig": "ZHtnYtB68TzYNU9mEBRbdkPna9mAxDAcJJsFL46WUcnxkJQAB12vJvd56SUZpu3qPWKJGdxpRnKpQsk8JWed5Ci",
     "verified": false,
     "flags": []
    },
    {
     "mint": "ADvfRzYxQgybAd7z7pkAvL5jeSgqF2pbk5RRAR2zDMJR",
     "symbol": "",
     "cost_usd": 1100.0,
     "proceeds_usd": 440.83,
     "value_usd": 0.0,
     "profit_usd": -659.17,
     "multiple": 0.4,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790983687,
     "last_trade_ts": 1791034688,
     "launched_ts": null,
     "first_buy_sig": "aBZLDexEoQLDk6DZq9JFkK5UWViscdNidaUv9HtR8Qx7DieCJhAYuENDsYTitXyvaNpmKCGWXeskw925fpn8pRn",
     "verified": false,
     "flags": []
    },
    {
     "mint": "FU36e3gRF3oJUgef7Xn18JPUQRuN548S8PhL65rECaYV",
     "symbol": "SARKA",
     "cost_usd": 3000.0,
     "proceeds_usd": 705.03,
     "value_usd": 0.0,
     "profit_usd": -2294.97,
     "multiple": 0.24,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790916597,
     "last_trade_ts": 1791175251,
     "launched_ts": 1790777589,
     "first_buy_sig": "4CmJpZka42PF9CguDc1jYiTdMn2v8piYZ347wmcHYQ1zCfDTcu31r8ouanXhuNysb6UuBxdw3Wxzzo3bUWbxGXPK",
     "verified": false,
     "flags": []
    },
    {
     "mint": "CNohWHNTurS7PpB55czspwUJfpk9yy92uf1wXdweEGg9",
     "symbol": "CATGPT",
     "cost_usd": 5000.0,
     "proceeds_usd": 6416.24,
     "value_usd": 0.0,
     "profit_usd": 1416.24,
     "multiple": 1.28,
     "buys": 1,
     "sells": 2,
     "first_buy_ts": 1790915689,
     "last_trade_ts": 1790916061,
     "launched_ts": 1790914072,
     "first_buy_sig": "4qKqaiGauD1yWqXBRSkKDiGfG72B2utfmyhmsP9XF3scgX6krRLZ56yAgei7TxGD1i8bgfVueCDo47eR9nr9GU3A",
     "verified": false,
     "flags": []
    },
    {
     "mint": "GoADAwux19tGxb3W4ykPzZz8p5JCSYaxBRpuW7s9pump",
     "symbol": "",
     "cost_usd": 8000.0,
     "proceeds_usd": 18186.16,
     "value_usd": 0.0,
     "profit_usd": 10186.16,
     "multiple": 2.27,
     "buys": 2,
     "sells": 5,
     "first_buy_ts": 1790913767,
     "last_trade_ts": 1791340554,
     "launched_ts": null,
     "first_buy_sig": "5SK3LLmiDoDdCmLnordYggDjxsJMSEGjyw7ab8Lg9EfmRVFqApXwj6NEfZ5JnKvvqLAPSufDdYGA5WcqdXViey4i",
     "verified": false,
     "flags": []
    },
    {
     "mint": "XsoCS1TfEyfFhfvj8EtZ528L3CaKBDBRqRapnBbDF2W",
     "symbol": "SPYx",
     "cost_usd": 8000.0,
     "proceeds_usd": 0.0,
     "value_usd": 81.09,
     "profit_usd": -8000.0,
     "multiple": 0.01,
     "buys": 2,
     "sells": 0,
     "first_buy_ts": 1790913767,
     "last_trade_ts": 1790945311,
     "launched_ts": 1773844911,
     "first_buy_sig": "5SK3LLmiDoDdCmLnordYggDjxsJMSEGjyw7ab8Lg9EfmRVFqApXwj6NEfZ5JnKvvqLAPSufDdYGA5WcqdXViey4i",
     "verified": true,
     "flags": []
    },
    {
     "mint": "GPuN3s5PZTPcQV7cykNaTyX9cVesPSyz7111nsNKu4cv",
     "symbol": "",
     "cost_usd": 2000.0,
     "proceeds_usd": 1643.66,
     "value_usd": 0.0,
     "profit_usd": -356.34,
     "multiple": 0.82,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790807452,
     "last_trade_ts": 1790807645,
     "launched_ts": null,
     "first_buy_sig": "5srFeYXeA9TTDvzR4h3Nx4bbC49yBbEAkhaQ6gMf43mXM7i5bjXgNE9XPyVu1bXR9uKPhFyXiSpzofMJjvrtdNQm",
     "verified": false,
     "flags": []
    },
    {
     "mint": "2QHXWq5TK64JbMptwMBP1BsfhrxZRRv9JsLa17X7pump",
     "symbol": "",
     "cost_usd": 800.06,
     "proceeds_usd": 1009.49,
     "value_usd": 0.0,
     "profit_usd": 209.42,
     "multiple": 1.26,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790799326,
     "last_trade_ts": 1790892986,
     "launched_ts": null,
     "first_buy_sig": "2nRCzvJTQKeYBSmojoCkx8NyxxL55AxZz1xzSCFuDcExfFK4s7hMSFgiqEk42Jeye8R7dHSy8M2J1BaRwqfgn2MY",
     "verified": false,
     "flags": []
    },
    {
     "mint": "CbcyNo7m1amFWqEQm2m4PLv1UNvpcL3C1Ujm6AkzpKoU",
     "symbol": "e/acc",
     "cost_usd": 14000.07,
     "proceeds_usd": 2036.01,
     "value_usd": 0.0,
     "profit_usd": -11964.05,
     "multiple": 0.15,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790792804,
     "last_trade_ts": 1791484503,
     "launched_ts": 1790370915,
     "first_buy_sig": "3NxNNCafrpRn5jTkheeEhTYrRAq53tMA2ez1LDvKsEVFd9ZxY5mxwoibwHa4T5eAjjZroEAprZcKR1Q1xzQqBoSv",
     "verified": false,
     "flags": []
    },
    {
     "mint": "9twiuSdTVkwtAC9XQDG57dFRhF4iqPih461HJfMZKci9",
     "symbol": "",
     "cost_usd": 8000.0,
     "proceeds_usd": 3555.65,
     "value_usd": 0.0,
     "profit_usd": -4444.35,
     "multiple": 0.44,
     "buys": 1,
     "sells": 2,
     "first_buy_ts": 1790786704,
     "last_trade_ts": 1790799285,
     "launched_ts": null,
     "first_buy_sig": "3jU9HjNFPXGWkJyPgvxFuNtiaXciTGQLt7t5zFTdE94ZDVTkQDxL71TpdCrgVtWhxTrcrgV7y5dyiJTyuATtgat7",
     "verified": false,
     "flags": []
    },
    {
     "mint": "3kmygWKZBkCYrgZHKfiuB9UFKTcDLTFFsKo3BWpmpump",
     "symbol": "PARASITE",
     "cost_usd": 1000.0,
     "proceeds_usd": 6447.12,
     "value_usd": 0.0,
     "profit_usd": 5447.12,
     "multiple": 6.45,
     "buys": 1,
     "sells": 2,
     "first_buy_ts": 1790646367,
     "last_trade_ts": 1790649507,
     "launched_ts": 1790644646,
     "first_buy_sig": "5cBMqdUDo4GRBLgunQRpFbsUCkCrvhpiUBcu5qJkBryoMdR6XpaDfGyWjdDF2HMd8vspM95hK1KNRMdjKniCQjE6",
     "verified": false,
     "flags": []
    },
    {
     "mint": "3hrakqTZceuodL7E5T3gpVcZjCaFFpuS7uxb4X59bijQ",
     "symbol": "",
     "cost_usd": 500.0,
     "proceeds_usd": 82.25,
     "value_usd": 0.0,
     "profit_usd": -417.75,
     "multiple": 0.16,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790610928,
     "last_trade_ts": 1790771097,
     "launched_ts": null,
     "first_buy_sig": "54H7kq57fcdckmKB5WJjCBNKxFwz555oXvwupjpHauzwEHWsiXBYgsfhgqzD6gQuDNSn3aLiPR9KtWRTUMkV3zjC",
     "verified": false,
     "flags": []
    },
    {
     "mint": "2iCpCQRKaFWjEgAgwUh2Bwvz9GyygAf2Wr8RXwKrnm6s",
     "symbol": "",
     "cost_usd": 7000.0,
     "proceeds_usd": 971.25,
     "value_usd": 0.0,
     "profit_usd": -6028.75,
     "multiple": 0.14,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790512439,
     "last_trade_ts": 1790514442,
     "launched_ts": null,
     "first_buy_sig": "5oLJFc9JtUt6GUmtJVRj261kheoJSQaKWygxZVitAZKt9yxqUj9DnqhtVvwrhrLMzdRWdXox6K4Qjd71Jki7QxBs",
     "verified": false,
     "flags": []
    },
    {
     "mint": "ZrueWB1YvjruJpTGiJSYYfyuL71FZeeSUwJY1ZPeyes",
     "symbol": "",
     "cost_usd": 7000.0,
     "proceeds_usd": 2289.26,
     "value_usd": 0.0,
     "profit_usd": -4710.74,
     "multiple": 0.33,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790461523,
     "last_trade_ts": 1790512896,
     "launched_ts": null,
     "first_buy_sig": "4siWcGS3mb6Ex6bCUn3cqCUjjM6YezTxCAQYDi9x9qh7f116rRqNVPbdUZXvjv2hVv3DmFJjtNnoSZbVKKBPFEJ9",
     "verified": false,
     "flags": []
    },
    {
     "mint": "4TQiE8UY2pbpsguBDjm2hEkxCExzU9Z2CzbkAE4Sw3nw",
     "symbol": "SIDELINED",
     "cost_usd": 500.0,
     "proceeds_usd": 412.65,
     "value_usd": 0.0,
     "profit_usd": -87.35,
     "multiple": 0.83,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790446078,
     "last_trade_ts": 1790448431,
     "launched_ts": 1790446080,
     "first_buy_sig": "4JUGyFo7SAzSL4bjwpJ7W7qLUHoamir5xKmnUkGohKzK5i8kkC52YdTGz8AcoZ6h3FwgexLFgyMc8UkQTDWbmxhX",
     "verified": false,
     "flags": []
    },
    {
     "mint": "GTBxUiw6wJdmmkCGZgRHLyYxqu1vG4KtRpeox6yDpump",
     "symbol": "JEANPHIL",
     "cost_usd": 59000.4,
     "proceeds_usd": 35628.88,
     "value_usd": 0.0,
     "profit_usd": -23371.52,
     "multiple": 0.6,
     "buys": 6,
     "sells": 2,
     "first_buy_ts": 1790343270,
     "last_trade_ts": 1790383229,
     "launched_ts": 1789844819,
     "first_buy_sig": "2wX7xU8ake3RHgvtgjQafk36qCtgcjY8LCx341Xaj76VfpChuZGagoHeXWDAbzRueUKznjWt5oz6JCqP6MqkW9Yr",
     "verified": true,
     "flags": []
    },
    {
     "mint": "BDbS4nVYqHfbc3XiWbToF39fojHfKMZBVihUscqTTd6M",
     "symbol": "CORINE",
     "cost_usd": 1500.0,
     "proceeds_usd": 1309.99,
     "value_usd": 0.0,
     "profit_usd": -190.01,
     "multiple": 0.87,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790110502,
     "last_trade_ts": 1790444666,
     "launched_ts": 1788890146,
     "first_buy_sig": "2b67socBSY9f7h6HPXJcSR4JKSAkfsDxLAfRgZjhQg8b1c2LKnFs9Gcc7HKrpSGnKLECbeKJbTVWYHUptUa9pFiK",
     "verified": true,
     "flags": []
    },
    {
     "mint": "8eMjbEgwqqBRLoHPFct6d5PRJeDuMD8d4AMhQKFYQceU",
     "symbol": "",
     "cost_usd": 3000.0,
     "proceeds_usd": 0.0,
     "value_usd": 0.0,
     "profit_usd": -3000.0,
     "multiple": 0.0,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1790048051,
     "last_trade_ts": 1790048051,
     "launched_ts": null,
     "first_buy_sig": "5aTARAjd3vVDyusqNJHznkxwZaAyozb4zUHM1J8sN1tKkPCSREpyExDa98bFGyYiXMdAWGSrahoZB64JXdL1mU3B",
     "verified": false,
     "flags": []
    },
    {
     "mint": "fvHLJUwsynVHJrssbZ8MLNyku9jt2izUspbBD4Spump",
     "symbol": "",
     "cost_usd": 7000.0,
     "proceeds_usd": 7286.29,
     "value_usd": 0.0,
     "profit_usd": 286.29,
     "multiple": 1.04,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1790014647,
     "last_trade_ts": 1790014884,
     "launched_ts": null,
     "first_buy_sig": "39wx4mK6uv2o844kPueNUNiYfT22pouTftfuGGguQpMvMs4zsnmJS9hiNhEgi2m7wEazetJ6um6KcStNyJ9QkuFe",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5gRNakEEg15bGo8DMPrdEwBcozBGm7LVutWGmnV26Kzg",
     "symbol": "",
     "cost_usd": 300.0,
     "proceeds_usd": 0.0,
     "value_usd": 0.0,
     "profit_usd": -300.0,
     "multiple": 0.0,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1789951649,
     "last_trade_ts": 1789951649,
     "launched_ts": null,
     "first_buy_sig": "2oUtn9pRqdMZyDg7RyEHaJ7H8Q1UxHKx3XcbSfttiTG46WVrmksiZuMrPMyV7VvYBjQwqRBivxQX2YLvpnyzCdzD",
     "verified": false,
     "flags": []
    },
    {
     "mint": "7asAszo3GcjvJuzdaArBGZXTNPWsyj9H8oDgMqVwo81g",
     "symbol": "",
     "cost_usd": 4000.0,
     "proceeds_usd": 1116.95,
     "value_usd": 0.0,
     "profit_usd": -2883.05,
     "multiple": 0.28,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1789771695,
     "last_trade_ts": 1789772884,
     "launched_ts": null,
     "first_buy_sig": "3CNJmNcHrf9R6q96q3R6j8LkPhybKVG94NWAtDD6B4R8qNKWVo3LvDjKcjV2ZSkeCW5soUbPbems3eaDePpqvc7Y",
     "verified": false,
     "flags": []
    },
    {
     "mint": "6AUURRdHb9TrfPHv9AMofa8NEVoZDXcsbWKcUBpFSRXs",
     "symbol": "CYPHERCAT",
     "cost_usd": 10000.0,
     "proceeds_usd": 8423.19,
     "value_usd": 0.0,
     "profit_usd": -1576.81,
     "multiple": 0.84,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1789761642,
     "last_trade_ts": 1789866935,
     "launched_ts": 1789749517,
     "first_buy_sig": "53raH5d4t4iquM8VAnUwpSb4byuqXeS8syQqCCcuyMgKTPvVPU6VhWBRYCrXMVFpShJCqdBVmamkvbBKjDC5LxUV",
     "verified": false,
     "flags": []
    },
    {
     "mint": "3W3K5i4T2vARM1UzJHh48dw4uNhjtg3Wk8GS2inmNUZV",
     "symbol": "",
     "cost_usd": 5000.0,
     "proceeds_usd": 2477.16,
     "value_usd": 0.0,
     "profit_usd": -2522.84,
     "multiple": 0.5,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1789748294,
     "last_trade_ts": 1789768741,
     "launched_ts": null,
     "first_buy_sig": "8fFq4jdYJbqNg3yDKeBqzjirtayN3MBeeWPMDdm6PtQZq5AooLPngx8tyHQjAxVDCVC4Er8FZY51xF5kmGZePFW",
     "verified": false,
     "flags": []
    },
    {
     "mint": "45muzYAo5uztkFHdA2jM89PJz13Kh5z4WzHJJpqv7mEi",
     "symbol": "",
     "cost_usd": 1000.06,
     "proceeds_usd": 673.72,
     "value_usd": 0.0,
     "profit_usd": -326.33,
     "multiple": 0.67,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1789668650,
     "last_trade_ts": 1789680967,
     "launched_ts": null,
     "first_buy_sig": "5MjChz2xh2BRgnt8v1F8oZtSaPczWK2LY9oYEKaqZyBDoQABwhyeGfmHdktFUdP9aMzWfkmWrY9SSeoeuoUZW2gY",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EC5zBYNL8mrr96SWc2adEXMpZ1ncdKdQvmLULKmm78Q4",
     "symbol": "",
     "cost_usd": 2000.0,
     "proceeds_usd": 949.85,
     "value_usd": 0.0,
     "profit_usd": -1050.15,
     "multiple": 0.47,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1789666510,
     "last_trade_ts": 1789747396,
     "launched_ts": null,
     "first_buy_sig": "vXi8UEo1T4eqWsjGN6fwUjmRwWyrppkHHpqn7mY6VuC4CV4B8HeaMVwR9xJWzEXp7dq3pNbnR5LUEb4awp7Q1ay",
     "verified": false,
     "flags": []
    },
    {
     "mint": "2XpTJbAYnsHoW39URC5LPf1Yjv7mXdQaB5Aiihsvm9Ce",
     "symbol": "",
     "cost_usd": 1500.0,
     "proceeds_usd": 603.0,
     "value_usd": 0.0,
     "profit_usd": -897.0,
     "multiple": 0.4,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1789611290,
     "last_trade_ts": 1789614264,
     "launched_ts": null,
     "first_buy_sig": "3Wk3wpCw4kN6tiQnzD7kTDfq8Ji8cKWzy2WkVxLgDDc8vvPeynEmRDuKohH4NLhHdPNqyDjMDNEGgnX1s8C1DtiC",
     "verified": false,
     "flags": []
    },
    {
     "mint": "LABSh5DTebUcUbEoLzXKCiXFJLecDFiDWiBGUU1GpxR",
     "symbol": "LABS",
     "cost_usd": 2000.0,
     "proceeds_usd": 2142.88,
     "value_usd": 0.0,
     "profit_usd": 142.88,
     "multiple": 1.07,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1789602629,
     "last_trade_ts": 1789603125,
     "launched_ts": 1722124976,
     "first_buy_sig": "5eiGW6v6ygx9QtBB78vhDKSsns6ReDLzPGCdC6ypJ5ftHmdQj1ZQXzBBgpxxEN4qXLezAPd2tZFc8mEHdiAYqCU8",
     "verified": true,
     "flags": []
    },
    {
     "mint": "G2KDX81e31T6pZbkrJLPKAXqKcd8VoE3UEp83rRtpump",
     "symbol": "",
     "cost_usd": 4000.0,
     "proceeds_usd": 6308.51,
     "value_usd": 0.0,
     "profit_usd": 2308.51,
     "multiple": 1.58,
     "buys": 1,
     "sells": 2,
     "first_buy_ts": 1789587111,
     "last_trade_ts": 1789588489,
     "launched_ts": null,
     "first_buy_sig": "5xdhTwFMUi4hjfUbRJyDnAJW65ZSkREU6JckmoGf8459v7hGneK6dY2ASZU4UbtynSmASSynRvwWXSKBCaed19Ho",
     "verified": false,
     "flags": []
    },
    {
     "mint": "7vSG4GX8qz5V36noSde5Z9xV8xAXAGqivDyaNytPVDJf",
     "symbol": "Tulip",
     "cost_usd": 22700.06,
     "proceeds_usd": 17987.2,
     "value_usd": 0.0,
     "profit_usd": -4712.85,
     "multiple": 0.79,
     "buys": 4,
     "sells": 5,
     "first_buy_ts": 1789238001,
     "last_trade_ts": 1789405269,
     "launched_ts": 1789236507,
     "first_buy_sig": "5axExD9W69gmpiMtnHnb8BRLPqCRB8UJYunwSdw2PmrbjsHqiYrSTHEmVqxDYcZF7B6rebYqwcjBr8wfVQCBj7Qc",
     "verified": false,
     "flags": []
    },
    {
     "mint": "HoK7vodcoVYQepStM1dDVyX5iMp2q5narY9bammuGPpe",
     "symbol": "",
     "cost_usd": 8500.0,
     "proceeds_usd": 25679.27,
     "value_usd": 0.0,
     "profit_usd": 17179.27,
     "multiple": 3.02,
     "buys": 2,
     "sells": 7,
     "first_buy_ts": 1789237811,
     "last_trade_ts": 1789398557,
     "launched_ts": null,
     "first_buy_sig": "5AZKyhFF4dLQnBXeoZYkV22WhG1aQALZQ8Jto2izBM1ngg6feWTbZ4i8GCuuCR7eR1cZfZ19AYQKuT6Cmksa2Tmr",
     "verified": false,
     "flags": []
    },
    {
     "mint": "9Vom9P3aqhfCdtwDD56jfekniZ3j16oGGF61jBQEyhym",
     "symbol": "BLENDCAT",
     "cost_usd": 400.0,
     "proceeds_usd": 0.0,
     "value_usd": 0.0,
     "profit_usd": -400.0,
     "multiple": 0.0,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1789168570,
     "last_trade_ts": 1789168570,
     "launched_ts": 1789163607,
     "first_buy_sig": "3Y7DhAqKjomXLCEPfd4yLXdYSpQTzbCtaJGVbQBC7srfCYj2SyWjxwhooxC4xAfSJxWSsarzWKVVNdYmSBEjcD1b",
     "verified": false,
     "flags": [
      "no liquidity (dead / rugged)"
     ]
    },
    {
     "mint": "G1jonmoSEbMJSwEg1AmgDAJq2utmuBSZct8oqttBf9rT",
     "symbol": "GRAMS",
     "cost_usd": 15000.0,
     "proceeds_usd": 10513.37,
     "value_usd": 0.0,
     "profit_usd": -4486.63,
     "multiple": 0.7,
     "buys": 1,
     "sells": 2,
     "first_buy_ts": 1789152627,
     "last_trade_ts": 1789159160,
     "launched_ts": 1789149132,
     "first_buy_sig": "4HoJFDwdxK1tiydBkT1gXjLmxKTnD3hMTgDhpRoLxdmXez6oW4WApQwchhxWeNrkL7Qo9TFoKqLpmcuhcgAV3Nms",
     "verified": true,
     "flags": []
    },
    {
     "mint": "HDEA1wMyocGGj9De8yY51qrCAWp7di3h7h12v2941dts",
     "symbol": "QCAT",
     "cost_usd": 2000.0,
     "proceeds_usd": 1524.0,
     "value_usd": 0.0,
     "profit_usd": -476.0,
     "multiple": 0.76,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1789097407,
     "last_trade_ts": 1789159165,
     "launched_ts": 1788988424,
     "first_buy_sig": "2knYsuKjPqHZ13DHbienznD3m5mDyvUa3QRjsWeqJPemHQHjQnUBsjenz6DQBpGgsorNs7pYRiBB1sEAMCj8gGLR",
     "verified": false,
     "flags": []
    },
    {
     "mint": "FUKVnLQnbaYqUj3yhdVLr2J6PcgMkbHiDQLLqkPjrg3K",
     "symbol": "",
     "cost_usd": 15000.0,
     "proceeds_usd": 5599.5,
     "value_usd": 0.0,
     "profit_usd": -9400.5,
     "multiple": 0.37,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1788983285,
     "last_trade_ts": 1788983510,
     "launched_ts": null,
     "first_buy_sig": "2bbTucu88KDzX6ZUv3LUXwXJQB2KAMKm77dtdyDYjreU81XZwb5zQRXBBaero8mNAshBjmGVpbwvpU3Cdm6PBc9v",
     "verified": false,
     "flags": []
    },
    {
     "mint": "H1kXUqEPkQNNeNjGNN5tuHf3nsQK2vB1jUA9c4RggpUf",
     "symbol": "ATTN",
     "cost_usd": 15000.0,
     "proceeds_usd": 39404.01,
     "value_usd": 0.0,
     "profit_usd": 24404.01,
     "multiple": 2.63,
     "buys": 1,
     "sells": 8,
     "first_buy_ts": 1788887210,
     "last_trade_ts": 1788901016,
     "launched_ts": 1788883011,
     "first_buy_sig": "3skEGyXk6L6wJXVJqao3SCnBHTueHFYTKvtFdbi1kj22wundSbw7raD8oQjeiBZkM5QTHbofo8G2ASo4yGCFkE9d",
     "verified": true,
     "flags": []
    },
    {
     "mint": "AGi2s9zPRPHs3zEDPhPTroumTEXK5ufymYSfEFndCSSW",
     "symbol": "LEVERCAT",
     "cost_usd": 31000.0,
     "proceeds_usd": 47264.9,
     "value_usd": 0.0,
     "profit_usd": 16264.9,
     "multiple": 1.52,
     "buys": 6,
     "sells": 9,
     "first_buy_ts": 1788790147,
     "last_trade_ts": 1789139586,
     "launched_ts": 1788780771,
     "first_buy_sig": "3jKrKeud9qB1MkdrZ8RvmMraF7XjVizuzan1kkSnqJ93PjLKpAGdvR8PDrchY1weSbBeaqL35NVuvhzi9mmRELL9",
     "verified": true,
     "flags": []
    },
    {
     "mint": "DUZN7M6ezXez9UVrou4N8UEGRkwnbWmXqqZgEKiZCrnN",
     "symbol": "MARKET",
     "cost_usd": 10000.0,
     "proceeds_usd": 291.36,
     "value_usd": 0.0,
     "profit_usd": -9708.64,
     "multiple": 0.03,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1788276032,
     "last_trade_ts": 1788307818,
     "launched_ts": 1788274476,
     "first_buy_sig": "4NhvfYPUAato2Hpj8ZLVN74x1zbFhckwSh5Eny166MFQs5M5Q4jMi8ZBqP7s2kR5nTwLVdJZ7VfxJ2FUMygUoe83",
     "verified": false,
     "flags": []
    },
    {
     "mint": "8K5X85PAJHAAVSvYaAzgVPPAPsqqHmvx16ZyBiscYF8L",
     "symbol": "CTO",
     "cost_usd": 21000.0,
     "proceeds_usd": 11258.98,
     "value_usd": 0.0,
     "profit_usd": -9741.02,
     "multiple": 0.54,
     "buys": 2,
     "sells": 2,
     "first_buy_ts": 1788250949,
     "last_trade_ts": 1788281137,
     "launched_ts": 1788250663,
     "first_buy_sig": "4rFt4zhpSTuR97SG6nkPryf4ESnJ8YXecV8T9WveVcLK1gwWmnLWWSqGEySaxn3uDZjuohM1Jmop1WifYJimmxFe",
     "verified": false,
     "flags": []
    },
    {
     "mint": "7TBkWkqohDZEoCAh1ykErGKyZzgFUEjxTv75xQeAvTeP",
     "symbol": "APEC",
     "cost_usd": 5005.0,
     "proceeds_usd": 4671.64,
     "value_usd": 0.04,
     "profit_usd": -333.36,
     "multiple": 0.93,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1788139852,
     "last_trade_ts": 1788140103,
     "launched_ts": 1788134399,
     "first_buy_sig": "3AqFRpaS2MCph1hadVsWJbAmJaoic4KBiinatjK8WyANEx25f9NBgmcp55Twj8ue4Rf2N8rpV1gFhq2ekxcDnADY",
     "verified": false,
     "flags": []
    },
    {
     "mint": "6dmevNoXBCdq77e6a926qeHA4544aE65ZWdMWpidpump",
     "symbol": "",
     "cost_usd": 1000.0,
     "proceeds_usd": 1042.82,
     "value_usd": 0.0,
     "profit_usd": 42.82,
     "multiple": 1.04,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1788055753,
     "last_trade_ts": 1788055785,
     "launched_ts": null,
     "first_buy_sig": "5eqtbo7npqtMQyKtsoV7ZVJ9tYm7beypBxV99UwhFc1X9KC9dwWEWUKfAK1TtrfJH3oK7hEmpNEHwfS5Uc68dS1M",
     "verified": false,
     "flags": []
    },
    {
     "mint": "25NtaXA44vwHcXL32QrS1S1AazoPf7MTXB6aMfMZpump",
     "symbol": "",
     "cost_usd": 3000.0,
     "proceeds_usd": 582.57,
     "value_usd": 0.0,
     "profit_usd": -2417.43,
     "multiple": 0.19,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1788055105,
     "last_trade_ts": 1788322190,
     "launched_ts": null,
     "first_buy_sig": "5agLfrxdgTXuLm91v494EwELe9EuMMcnFPEbQG2E9RcArm1Fy6v4tNNmjEtNAUFn2qk6sy7N3NfmdeHzsGzia8cE",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EMWtbpHaNqMbjUMZguuazhuZUVLWG3z4C5oZnGJPSqxS",
     "symbol": "GOLD",
     "cost_usd": 5000.0,
     "proceeds_usd": 4178.2,
     "value_usd": 0.0,
     "profit_usd": -821.8,
     "multiple": 0.84,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1787969632,
     "last_trade_ts": 1787969844,
     "launched_ts": 1787963712,
     "first_buy_sig": "4QKGY2arXjAv61LkpXXRQFv4a54StG5YUqh5HsPczN4dhHfPio4fJR1Jh1E2rphjJKhnCJpjQ5nodG6TqD7dfFzv",
     "verified": false,
     "flags": []
    },
    {
     "mint": "CTPoyCwkjMvoJwU4xvZZqoD8tiYk6yDchySiN5gGpump",
     "symbol": "fone",
     "cost_usd": 50000.0,
     "proceeds_usd": 46882.28,
     "value_usd": 0.0,
     "profit_usd": -3117.72,
     "multiple": 0.94,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1787868477,
     "last_trade_ts": 1787870517,
     "launched_ts": 1787789024,
     "first_buy_sig": "2rqkuSeZCnKZeraGxUB3kSRWdoNXSzuEaCpQPHyXtjZWKwx4vKUy2u1yxnappV384RKXg8ucMRhN3jXYyEhQydxP",
     "verified": true,
     "flags": []
    },
    {
     "mint": "At5beVG2zdJWSag72tH7xgJdQVq9A8iwQrRQaZM5pump",
     "symbol": "",
     "cost_usd": 800.0,
     "proceeds_usd": 26.06,
     "value_usd": 0.0,
     "profit_usd": -773.94,
     "multiple": 0.03,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1787756998,
     "last_trade_ts": 1788680971,
     "launched_ts": null,
     "first_buy_sig": "3fRHPaKj1TJX1otZwH8UKNqhrPPVhNQ9hgvjeratYjpdipwhufMGmNwCoGMomNFGh2j1ahM9iFbvzLp9b25bnoS1",
     "verified": false,
     "flags": []
    },
    {
     "mint": "3gjBts3YV6AtXr5WPY9PviakFgosPrVT74hVeUEGov1B",
     "symbol": "aoc",
     "cost_usd": 4500.0,
     "proceeds_usd": 1463.76,
     "value_usd": 0.0,
     "profit_usd": -3036.24,
     "multiple": 0.33,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1787750875,
     "last_trade_ts": 1794648295,
     "launched_ts": 1779283127,
     "first_buy_sig": "To7VaZLKVbvsZDUua7GpHkgki64B2nnUvMd6ptBJH38r9mVruYG5oBXt3YM5c93vTbz9APat7BwSoJ6btj63Cfz",
     "verified": true,
     "flags": []
    },
    {
     "mint": "39fNg98hhpyiRTGD8Gf8y5MwFVgJJZEnDyTMKdDZpump",
     "symbol": "",
     "cost_usd": 5000.0,
     "proceeds_usd": 54.02,
     "value_usd": 0.0,
     "profit_usd": -4945.98,
     "multiple": 0.01,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1787660541,
     "last_trade_ts": 1788681040,
     "launched_ts": null,
     "first_buy_sig": "2ACh5ekkDS73C1oL9o8fBKoyxcDYfAFxTPiuE4cPg1bsQ5csw8V6Z3xCvG3HxQBBW87PStKjJAeBK4kybUo9f5M8",
     "verified": false,
     "flags": []
    },
    {
     "mint": "9mz9qroXctcygnu3MLXnYTqi9Lixmac5kQ6cDFZHpump",
     "symbol": "",
     "cost_usd": 5000.0,
     "proceeds_usd": 1415.78,
     "value_usd": 0.0,
     "profit_usd": -3584.22,
     "multiple": 0.28,
     "buys": 1,
     "sells": 2,
     "first_buy_ts": 1787445209,
     "last_trade_ts": 1787677497,
     "launched_ts": null,
     "first_buy_sig": "2gm4Lj1s5WEeVYvX4DLoMBBWKJJUPUD32t5Xw41DptkXLbRhmpdRQnm1Ysy38FNhWtCrEipKAoxpTvvcRp3jFFQD",
     "verified": false,
     "flags": []
    },
    {
     "mint": "ApZuxdpzMrbEYTGEzeY9afh5pj9d6qPRJCTgQYiipbKg",
     "symbol": "CYBERLEEK",
     "cost_usd": 23969.22,
     "proceeds_usd": 45238.68,
     "value_usd": 0.0,
     "profit_usd": 21269.46,
     "multiple": 1.89,
     "buys": 1,
     "sells": 2,
     "first_buy_ts": 1787437388,
     "last_trade_ts": 1787611773,
     "launched_ts": 1786828046,
     "first_buy_sig": "2SSTXZGXLMymyPVM9zW2oWEEjBbMQ9RsM47GessvSiiG32uJgkQGUBWo5Um7gFQ4b16MbLkyXdqhDxWXeZPGJgb7",
     "verified": true,
     "flags": []
    },
    {
     "mint": "8g2Z9sPJb3x5PN1P1GZbh6a9pu6naTycV1ACErKypump",
     "symbol": "",
     "cost_usd": 1486.64,
     "proceeds_usd": 1597.49,
     "value_usd": 0.0,
     "profit_usd": 110.85,
     "multiple": 1.07,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1787351058,
     "last_trade_ts": 1787351138,
     "launched_ts": null,
     "first_buy_sig": "2UfrbWsQqgpQa8E53VrmX24zMiirRPC2SbBoQgQTwVXqPSHimhgR8vn53fshW2vvHjjsU5Vmn1Po1fpmDUHPbpm8",
     "verified": false,
     "flags": []
    },
    {
     "mint": "HDXeZq5Komdc4gcPbLgmrZFcsbupoteZkf1cPitRpump",
     "symbol": "",
     "cost_usd": 800.0,
     "proceeds_usd": 297.69,
     "value_usd": 0.0,
     "profit_usd": -502.31,
     "multiple": 0.37,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1787336025,
     "last_trade_ts": 1787343403,
     "launched_ts": null,
     "first_buy_sig": "4V73quQTV6eqvFwCbttzpvLtsokfsVXUn8NDDxCdzJsBivnJBjcuQvn4NyQ1KLxgGt942NLE3PDfQjg5C7Czaoc5",
     "verified": false,
     "flags": []
    },
    {
     "mint": "7g2xyrq9Fk1TvFiqqcmLJAQ9jAtfHobmrdzzM9Dp2SpV",
     "symbol": "",
     "cost_usd": 3000.0,
     "proceeds_usd": 1663.96,
     "value_usd": 0.0,
     "profit_usd": -1336.04,
     "multiple": 0.55,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1787158913,
     "last_trade_ts": 1787240186,
     "launched_ts": null,
     "first_buy_sig": "2TZSxhugwqE4DXzqLLgwUBBqj2By9UvCmxi75mm66Dkw8hP92t9sfFtFBR1YWm27W6cFgQA6YKqnaeAGn2aDt3tU",
     "verified": false,
     "flags": []
    },
    {
     "mint": "RmtMAYVTTFv2iK9muMrXEoAnSSsZPPgRPbqZCKwNDYk",
     "symbol": "EYE",
     "cost_usd": 26930.23,
     "proceeds_usd": 11261.35,
     "value_usd": 0.0,
     "profit_usd": -15668.88,
     "multiple": 0.42,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1786984359,
     "last_trade_ts": 1786990737,
     "launched_ts": 1786981936,
     "first_buy_sig": "4nCFCVba89CLW2wmHfoFeaZkH7jiu1uPauWa5fMYzgaSP7bPiu64jd1hUY13vKPNTFChJECbaRmtRi4wGVawhofz",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EkcTa8n14fXcHdfvZqCg72cTCutJnnKb19vcHwKTpump",
     "symbol": "Qenis",
     "cost_usd": 9000.0,
     "proceeds_usd": 16514.26,
     "value_usd": 0.0,
     "profit_usd": 7514.26,
     "multiple": 1.83,
     "buys": 2,
     "sells": 3,
     "first_buy_ts": 1786739351,
     "last_trade_ts": 1787750219,
     "launched_ts": 1786589642,
     "first_buy_sig": "Lz6q7TUnoevTpNuv2P2WbbZYW4WULRoDYLJyN3jA8B9ob8RkAcfgVk4H4mN3gDHB3QbgH64qYorCyKf2bQ6U5of",
     "verified": false,
     "flags": []
    }
   ]
  },
  {
   "wallet": "5Vx9yHpQrNDoM3YPPYAbGHtHThQaYb713QuzP5oonLmd",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #9 @ThePrimeGreek ($283.0k PnL, 514 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 78,
    "judged": 78,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 27,
    "min_multiple": 0.44,
    "median_multiple": 1.02,
    "best_multiple": 1.55,
    "invested_usd": 1043616.58,
    "realized_usd": 99256.92,
    "gem_profit_usd": 0,
    "hit_rate": 0.0,
    "unverified": 54,
    "tx_count": 2407
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5",
    "78 trade(s) under 5x (worst 0.44x)",
    "54 trade(s) in coins Jupiter has not verified"
   ],
   "flags": [],
   "notes": [
    "1916 trade(s) placed through the Fomo app"
   ],
   "data_source": "helius",
   "gems": [],
   "trades": [
    {
     "mint": "G5bStqnKXv11fmPvMaagUbZi86BGnpf9zZtyPQtAdaos",
     "symbol": "ICM",
     "cost_usd": 20000.0,
     "proceeds_usd": 19280.23,
     "value_usd": 0.0,
     "profit_usd": -719.77,
     "multiple": 0.96,
     "buys": 2,
     "sells": 2,
     "first_buy_ts": 1761764595,
     "last_trade_ts": 1761766223,
     "launched_ts": 1757607718,
     "first_buy_sig": "3ySwweyxbTQkfjezD3nEs44Hs2HJsFVtYr4YTEvyZu31baKj5Zi54duJik2CfPyDDL4GmtuAm7XY9LQvWFSyVMHJ",
     "verified": false,
     "flags": []
    },
    {
     "mint": "8BpqZ9xxfSNSLxsU7xtKsKYGWLJuxLaVEoZPni5AP777",
     "symbol": "",
     "cost_usd": 4500.0,
     "proceeds_usd": 3886.48,
     "value_usd": 0.0,
     "profit_usd": -613.52,
     "multiple": 0.86,
     "buys": 3,
     "sells": 2,
     "first_buy_ts": 1761734929,
     "last_trade_ts": 1761740062,
     "launched_ts": null,
     "first_buy_sig": "22y1SHSrndwysMpkyzKynqnVkPjTzpftzKVFiUUi8ofLwN1Q9UE6a4PMFefdqJh5DjL4kRUby5xBHLgELNFLMev1",
     "verified": false,
     "flags": []
    },
    {
     "mint": "7ztJWBzawnLB1UeEC1zRiyuxqhd2r3oxYYD2ouKVnBLV",
     "symbol": "",
     "cost_usd": 1500.0,
     "proceeds_usd": 1264.82,
     "value_usd": 0.0,
     "profit_usd": -235.18,
     "multiple": 0.84,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761718938,
     "last_trade_ts": 1761719030,
     "launched_ts": null,
     "first_buy_sig": "5kAiu1aGBXMEtNGfgfZP4U9SH3UMNDdXuG2EDJLpt5L8dnSekVPpmSBmbsbiKx5AGVFKmCVSFgYDQUNuX4azS7ZY",
     "verified": false,
     "flags": []
    },
    {
     "mint": "J7tYmq2JnQPvxyhcXpCDrvJnc9R5ts8rv7tgVHDPsw7U",
     "symbol": "FLOYDAI",
     "cost_usd": 2000.0,
     "proceeds_usd": 2355.8,
     "value_usd": 0.0,
     "profit_usd": 355.8,
     "multiple": 1.18,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761715700,
     "last_trade_ts": 1761715955,
     "launched_ts": 1713339266,
     "first_buy_sig": "3TVVbfZefXYirQVts8qE5bJE5eSHjW8WxB3GvyujQDyrNgTRvzFR8AjMKZ4xGdx3zJ5XHLSayrgm4LgZCxBG4rn4",
     "verified": true,
     "flags": []
    },
    {
     "mint": "Hjw6bEcHtbHGpQr8onG3izfJY5DJiWdt7uk2BfdSpump",
     "symbol": "",
     "cost_usd": 5000.0,
     "proceeds_usd": 5097.28,
     "value_usd": 0.0,
     "profit_usd": 97.28,
     "multiple": 1.02,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761673965,
     "last_trade_ts": 1761674681,
     "launched_ts": null,
     "first_buy_sig": "hjDCmdApgf8jTTzdwHki3t1tJTnbssR9yX6evKFNTLfMGtXPfRxWuEqesmTTxKiqVkX2gD4ALQMSAuF4iYZwg9i",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EsXKXmYAHgmTX1QTf7vL6V9XNrVEJz5KGntwMEmrcBLV",
     "symbol": "",
     "cost_usd": 2200.0,
     "proceeds_usd": 2520.56,
     "value_usd": 0.0,
     "profit_usd": 320.56,
     "multiple": 1.15,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1761664414,
     "last_trade_ts": 1761664734,
     "launched_ts": null,
     "first_buy_sig": "63k8qJYTguDDNBcHstrP3c8ZSNLkhunGjaGB7MQUqqsDPpcfTiSRLRktXTztd1618dqmPVfk2QF7Q1C2X18FCXSk",
     "verified": false,
     "flags": []
    },
    {
     "mint": "GEuuznWpn6iuQAJxLKQDVGXPtrqXHNWTk3gZqqvJpump",
     "symbol": "ACE",
     "cost_usd": 10.0,
     "proceeds_usd": 9.33,
     "value_usd": 0.0,
     "profit_usd": -0.67,
     "multiple": 0.93,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761663106,
     "last_trade_ts": 1761664744,
     "launched_ts": 1739586663,
     "first_buy_sig": "5rifb1MW1ytK4u322fskSu6z28ZBEsS4KwU8TyYDJxhR9s2tv5z7AQ12F6mEW7we4uF9ooUiPbTHvuATWWPqtv1N",
     "verified": false,
     "flags": []
    },
    {
     "mint": "AkePSMmyZ3hg85WyDMFUp1svEhzkbvbmwkSR5JPtbBLV",
     "symbol": "",
     "cost_usd": 3500.0,
     "proceeds_usd": 3486.65,
     "value_usd": 0.0,
     "profit_usd": -13.35,
     "multiple": 1.0,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1761659679,
     "last_trade_ts": 1761659826,
     "launched_ts": null,
     "first_buy_sig": "jzyMjrMkVhb2Thb4LmHqDdJ1Ashrkmy738g5sXW5iiYLxENefYCPnbUQqrJFmU5ZN64x616dUzhYZ6LiryDrxvT",
     "verified": false,
     "flags": []
    },
    {
     "mint": "6WyY6YEFUBGhqYBHbsvjUdDMLFAh3ykHB12PV7oNpump",
     "symbol": "",
     "cost_usd": 2000.0,
     "proceeds_usd": 1387.57,
     "value_usd": 0.0,
     "profit_usd": -612.43,
     "multiple": 0.69,
     "buys": 7,
     "sells": 1,
     "first_buy_ts": 1761636526,
     "last_trade_ts": 1761638313,
     "launched_ts": null,
     "first_buy_sig": "3zk68C3KgXea5siuYyuzAyBmGhDmQWKs4YThpgowp1adshnaeu9H897y5gd1ERTSAPUtA7hJ2WjbWyzvshkfEE9a",
     "verified": false,
     "flags": []
    },
    {
     "mint": "CtmadLp7st6DSehwFBE4BFvizBQib7kv8quJDTyoUJSP",
     "symbol": "",
     "cost_usd": 6000.0,
     "proceeds_usd": 5815.38,
     "value_usd": 0.0,
     "profit_usd": -184.62,
     "multiple": 0.97,
     "buys": 3,
     "sells": 2,
     "first_buy_ts": 1761633451,
     "last_trade_ts": 1761638065,
     "launched_ts": null,
     "first_buy_sig": "63HACtomjqxk2t4aoubj3UVCQF8Kz1TpnKER8xRSVCKXHixJPeHbHnR2em8SbechJC4JBhd9p2y7z6F8yy5wn25Q",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5bZvQWq86Ug54VAaNpxxebzR9cAHCLgo9AMVHnuANdev",
     "symbol": "",
     "cost_usd": 5000.0,
     "proceeds_usd": 4956.93,
     "value_usd": 0.0,
     "profit_usd": -43.07,
     "multiple": 0.99,
     "buys": 2,
     "sells": 2,
     "first_buy_ts": 1761623707,
     "last_trade_ts": 1761624911,
     "launched_ts": null,
     "first_buy_sig": "3htGGMvtBKuzSpZbahxZEPzu9HAosfxzCCgdigyFkwnzKZeTfB7VAgrZbUb3xui8mK4aDnWLVFW96U1ceNx4BUnc",
     "verified": false,
     "flags": []
    },
    {
     "mint": "927LiYw7a3AtCZtszLDaYY1kD7i5vN1w2YXnbn6c9dev",
     "symbol": "",
     "cost_usd": 3000.0,
     "proceeds_usd": 3235.66,
     "value_usd": 0.0,
     "profit_usd": 235.66,
     "multiple": 1.08,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761596459,
     "last_trade_ts": 1761596481,
     "launched_ts": null,
     "first_buy_sig": "4yDKFsSASebLNjBLuBVzouubyYKkqCd5mAz9LmrR81tgyJwXFdK35G5D1UAUDojNGNs47qQMxHTp8KGwWAmM9Cy6",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EfPoo4wWgxKVToit7yX5VtXXBrhao4G8L7vrbKy6pump",
     "symbol": "DEXTER",
     "cost_usd": 100.0,
     "proceeds_usd": 91.6,
     "value_usd": 0.0,
     "profit_usd": -8.4,
     "multiple": 0.92,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761588248,
     "last_trade_ts": 1761588730,
     "launched_ts": 1760658491,
     "first_buy_sig": "2aUDYNJZ3xZvA1p5C4BS9A2XXHHZTRvhwAt72QTpjTZBjaszMBSYwgGVR9wKci1SkMYJJu4YTEhA3YqXuWQM1tm4",
     "verified": true,
     "flags": []
    },
    {
     "mint": "Cy1GS2FqefgaMbi45UunrUzin1rfEmTUYnomddzBpump",
     "symbol": "MOBY",
     "cost_usd": 15000.0,
     "proceeds_usd": 14876.91,
     "value_usd": 0.0,
     "profit_usd": -123.09,
     "multiple": 0.99,
     "buys": 3,
     "sells": 2,
     "first_buy_ts": 1761585624,
     "last_trade_ts": 1761586208,
     "launched_ts": 1736791643,
     "first_buy_sig": "1Wi9e9GBLyMr5Qerdbq46s6wDBNNHUW1xyYvAPDyngaPCc9GVEvRsVW66J3orsJGAJfsX7DqC4JvHw7jZMREjYB",
     "verified": true,
     "flags": []
    },
    {
     "mint": "FCPMdpvwxtWBvgDDsPuBb6wyf41ik2gtPqNN9jWSBAGS",
     "symbol": "PPW",
     "cost_usd": 2000.0,
     "proceeds_usd": 2276.88,
     "value_usd": 0.0,
     "profit_usd": 276.88,
     "multiple": 1.14,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761572597,
     "last_trade_ts": 1761573119,
     "launched_ts": 1757527548,
     "first_buy_sig": "25ygRdA8aDWKDu4ccu4nD2WeRWGVsqmEXD69e1W6Jvpir2sok2JVWELgTpxxb3VytEgyJqDnEvkFYqVQCFp1Fh99",
     "verified": true,
     "flags": []
    },
    {
     "mint": "qnko6WJGEwEU3JYQFZakLe9V8dmS4YAXFARHeRipump",
     "symbol": "LIL",
     "cost_usd": 4800.0,
     "proceeds_usd": 4830.86,
     "value_usd": 0.0,
     "profit_usd": 30.86,
     "multiple": 1.01,
     "buys": 16,
     "sells": 1,
     "first_buy_ts": 1761566884,
     "last_trade_ts": 1761582586,
     "launched_ts": 1760974010,
     "first_buy_sig": "2pvtaPvSGbtezajUB9vivwAmAs5EQdLQ4MQXRVkLtcB3k18hXSH4PF5NgMFP7BJ4ySR22wenZdyicQYRAr84KDrU",
     "verified": true,
     "flags": []
    },
    {
     "mint": "LYLikzBQtpa9ZgVrJsqYGQpR3cC1WMJrBHaXGrQmeta",
     "symbol": "LOYAL",
     "cost_usd": 18000.0,
     "proceeds_usd": 16948.45,
     "value_usd": 0.0,
     "profit_usd": -1051.55,
     "multiple": 0.94,
     "buys": 6,
     "sells": 2,
     "first_buy_ts": 1761501510,
     "last_trade_ts": 1761503164,
     "launched_ts": 1761174194,
     "first_buy_sig": "3Nq9uFQE9rbtF3iU922J5rbbfgXBu7sC8nLi8VmLcpcmRrTaBs4gycE1Q8t8rXCayKso9TrRUKuGtfhszSmRirzM",
     "verified": true,
     "flags": [
      "no liquidity (dead / rugged)"
     ]
    },
    {
     "mint": "CQwwRomsuWsUCPYomZmRnwMns4ZCTASc31ExMvSysAF2",
     "symbol": "",
     "cost_usd": 5900.0,
     "proceeds_usd": 5801.05,
     "value_usd": 0.0,
     "profit_usd": -98.95,
     "multiple": 0.98,
     "buys": 9,
     "sells": 3,
     "first_buy_ts": 1761494231,
     "last_trade_ts": 1761571223,
     "launched_ts": null,
     "first_buy_sig": "4ZhY41uznagTjq23E8XsseDHVUGQpwF9KJWkZxRVJuG4ikwcC2yS6SwjrzszfTKLm41x7QtFHJyMJ63qwqETH6YG",
     "verified": false,
     "flags": []
    },
    {
     "mint": "CeFrV65BuLHSsa4XGjaJau1af8Jr8e6Kxqc1iixwpump",
     "symbol": "",
     "cost_usd": 2500.0,
     "proceeds_usd": 2499.94,
     "value_usd": 0.0,
     "profit_usd": -0.06,
     "multiple": 1.0,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1761494010,
     "last_trade_ts": 1761495054,
     "launched_ts": null,
     "first_buy_sig": "2uPfpbDKeN9wjDzdqYLTpRTGfU2vrRfid592x2J5PUTSVgPmitsCJm4G5cQ5sBwdQAzsDm7JaUTkVRjqXJHDhmCS",
     "verified": false,
     "flags": []
    },
    {
     "mint": "MNDEFzGvMt87ueuHvVU9VcTqsAP5b3fTGPsHuuPA5ey",
     "symbol": "MNDE",
     "cost_usd": 10000.0,
     "proceeds_usd": 9794.27,
     "value_usd": 0.0,
     "profit_usd": -205.73,
     "multiple": 0.98,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761487265,
     "last_trade_ts": 1761487485,
     "launched_ts": 1682563068,
     "first_buy_sig": "5QNqvqSudAdrAWDEudEJ1fXbodNN9JGPc1smXoyGnJD3GARoUi2hixg3rmtmV5AV5SZLQwzhjdSxymREJfteP2dU",
     "verified": true,
     "flags": []
    },
    {
     "mint": "CARDSccUMFKoPRZxt5vt3ksUbxEFEcnZ3H2pd3dKxYjp",
     "symbol": "CARDS",
     "cost_usd": 20000.0,
     "proceeds_usd": 19494.27,
     "value_usd": 0.0,
     "profit_usd": -505.73,
     "multiple": 0.97,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761486529,
     "last_trade_ts": 1761487378,
     "launched_ts": 1756493686,
     "first_buy_sig": "3abVbKL9EjUnv3pphF3UpyPxyf43hxbYvBCaTA3aiv2oNUd4bdoYYznLqRU8wB9gFeAM8Axh7CXYSuoDy1V4cXRw",
     "verified": true,
     "flags": []
    },
    {
     "mint": "EebvSxfGbjyHMJ2bu1jhtNidbhVbQJtcg9y561Kipump",
     "symbol": "",
     "cost_usd": 4000.0,
     "proceeds_usd": 4058.36,
     "value_usd": 0.0,
     "profit_usd": 58.36,
     "multiple": 1.01,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1761486396,
     "last_trade_ts": 1761489944,
     "launched_ts": null,
     "first_buy_sig": "nT2u8MNxbn8wCWwiy43dpQv1vDTcFRNdXoywokofWWe3vY2Wnts4B4ZzhjhDSno8chHcraoLM917YzMzhaUz5k8",
     "verified": true,
     "flags": []
    },
    {
     "mint": "8vYdMxuaTven3VXnfagGvYjDFya1EgUE2ZoyujC3gBLV",
     "symbol": "",
     "cost_usd": 17000.0,
     "proceeds_usd": 16280.44,
     "value_usd": 0.0,
     "profit_usd": -719.56,
     "multiple": 0.96,
     "buys": 4,
     "sells": 4,
     "first_buy_ts": 1761477204,
     "last_trade_ts": 1761491247,
     "launched_ts": null,
     "first_buy_sig": "47PsR9f29nD9m4rjjCSvLtv323zwH4Hx1SRWu8tnpG7q8cfqzBzCSMUW5V2rb99RVtXbRtwBU7cbHxeuQpvth4NA",
     "verified": false,
     "flags": []
    },
    {
     "mint": "F9GqoJRPzQnGzvP7cQzLHB7C22DToHQYWfsPvhKwqrpC",
     "symbol": "FREGO",
     "cost_usd": 2000.0,
     "proceeds_usd": 2255.24,
     "value_usd": 0.0,
     "profit_usd": 255.24,
     "multiple": 1.13,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761418570,
     "last_trade_ts": 1761419002,
     "launched_ts": 1729543773,
     "first_buy_sig": "2VAcs4qEYWuAW6GepNE7EAuXQ2aYP7wgmEM4p9d55cohiuMB3VAYP7n59esEfzvWjeQoDNhs7wNWAEpscKApE5uR",
     "verified": false,
     "flags": []
    },
    {
     "mint": "PRVT6TB7uss3FrUd2D9xs2zqDBsa3GbMJMwCQsgmeta",
     "symbol": "UMBRA",
     "cost_usd": 55000.0,
     "proceeds_usd": 64573.5,
     "value_usd": 0.0,
     "profit_usd": 9573.5,
     "multiple": 1.17,
     "buys": 11,
     "sells": 24,
     "first_buy_ts": 1761417663,
     "last_trade_ts": 1761637856,
     "launched_ts": 1760108578,
     "first_buy_sig": "dXPP1ufbbmNNZLQEnfDRx4C19t3fToRtaVrkfUJFby3Ph1dhizkNy6w1uhPSfw2v1AD41njgANct3xSq4TbcrRT",
     "verified": true,
     "flags": []
    },
    {
     "mint": "8x5VqbHA8D7NkD52uNuS5nnt3PwA8pLD34ymskeSo2Wn",
     "symbol": "ZEREBRO",
     "cost_usd": 69.0,
     "proceeds_usd": 65.84,
     "value_usd": 0.0,
     "profit_usd": -3.16,
     "multiple": 0.95,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761416366,
     "last_trade_ts": 1761416851,
     "launched_ts": 1730142507,
     "first_buy_sig": "2cjGRC5PToyz4wsCwyzDMzZ9WFyk4dZmW4ydinpHhAEsSwA9p3GxCEXwcGiMwQ96vPoGkWoCVX5FJyHoSZdUsWsb",
     "verified": true,
     "flags": []
    },
    {
     "mint": "79yTpy8uwmAkrdgZdq6ZSBTvxKsgPrNqTLvYQBh1pump",
     "symbol": "BULLY",
     "cost_usd": 5000.0,
     "proceeds_usd": 5978.69,
     "value_usd": 0.0,
     "profit_usd": 978.69,
     "multiple": 1.2,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761412070,
     "last_trade_ts": 1761412109,
     "launched_ts": 1729118300,
     "first_buy_sig": "2hA1d4mvx1B7arm2kxebuebPnDypPELoERxR9zwES7pafEEJdPVDrQ5Z1neDHrMqaLKsQUwJ5BmCknenSwRFacPS",
     "verified": true,
     "flags": []
    },
    {
     "mint": "oreoU2P8bN6jkk3jbaiVxYnG1dCXcYxwhwyK9jSybcp",
     "symbol": "ORE",
     "cost_usd": 56800.0,
     "proceeds_usd": 62755.23,
     "value_usd": 0.0,
     "profit_usd": 5955.23,
     "multiple": 1.1,
     "buys": 23,
     "sells": 17,
     "first_buy_ts": 1761370248,
     "last_trade_ts": 1761401492,
     "launched_ts": 1723042425,
     "first_buy_sig": "5ukUDvQsbNXKLZrL69R7H2b3Cvj6J7jQUaMbmbRy4ULsVw3E5X9VgcnsxxqruMJcdrDsTwBMPkCBXntxufimsv4o",
     "verified": true,
     "flags": []
    },
    {
     "mint": "CuXmQvh4DVTdWBdC2d3pNq8UXqbKJ3w9RPBTAALcKcTb",
     "symbol": "DIRA",
     "cost_usd": 16500.0,
     "proceeds_usd": 20352.48,
     "value_usd": 0.0,
     "profit_usd": 3852.48,
     "multiple": 1.23,
     "buys": 9,
     "sells": 20,
     "first_buy_ts": 1761368093,
     "last_trade_ts": 1761376774,
     "launched_ts": 1747229990,
     "first_buy_sig": "TUN8vxsuTFWgivfbhmAoU62798Twt811zRXjoUUmaWkee1pgKaPzV6KweP5Exj714YuHhLaEm1KTmBabpSjEtbY",
     "verified": false,
     "flags": []
    },
    {
     "mint": "6d5zHW5B8RkGKd51Lpb9RqFQSqDudr9GJgZ1SgQZpump",
     "symbol": "AVB",
     "cost_usd": 73100.0,
     "proceeds_usd": 92404.54,
     "value_usd": 0.0,
     "profit_usd": 19304.54,
     "multiple": 1.26,
     "buys": 30,
     "sells": 43,
     "first_buy_ts": 1761353995,
     "last_trade_ts": 1761580378,
     "launched_ts": 1730051832,
     "first_buy_sig": "2NLaVT6eRaUPoj9B8C5QFhXHu3hgTuy9yZBy85k2yNz9aYV38m7dDKp5gT9C9rqe4vY5kWa8btEtzoXrndcfSNR4",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EgHo1Tq81VHKSYSx9KiWEsZvKRb5fZD9M4y5HPyUmoon",
     "symbol": "",
     "cost_usd": 20500.0,
     "proceeds_usd": 20752.55,
     "value_usd": 0.0,
     "profit_usd": 252.55,
     "multiple": 1.01,
     "buys": 21,
     "sells": 15,
     "first_buy_ts": 1761289064,
     "last_trade_ts": 1761474184,
     "launched_ts": null,
     "first_buy_sig": "3o5bZsgWzk3DHK9kzTYQPZU21W8bKqJsSeyXdWPrnuCBEqpVQegQLRvDPmF3LwL3UrRk68iaqCK7HDKWBWy1Gzww",
     "verified": false,
     "flags": []
    },
    {
     "mint": "73UdJevxaNKXARgkvPHQGKuv8HCZARszuKW2LTL3pump",
     "symbol": "ZARA",
     "cost_usd": 12000.0,
     "proceeds_usd": 15510.29,
     "value_usd": 0.0,
     "profit_usd": 3510.29,
     "multiple": 1.29,
     "buys": 8,
     "sells": 10,
     "first_buy_ts": 1761286199,
     "last_trade_ts": 1761289719,
     "launched_ts": 1731390804,
     "first_buy_sig": "4G8wTPAXPNrqU1qQ4VdbksCUcYKTYBuDMyAQ2gtkNMfHTri64N8FMtb7xHnejVuQqrA9QyBHC3hNAUfAvQptor61",
     "verified": true,
     "flags": []
    },
    {
     "mint": "3Ydb2n8vAFdBJYpdiZEoDxRXLmiGDY1fuizVmMPMpump",
     "symbol": "OPAN",
     "cost_usd": 3000.0,
     "proceeds_usd": 4653.52,
     "value_usd": 0.0,
     "profit_usd": 1653.52,
     "multiple": 1.55,
     "buys": 1,
     "sells": 6,
     "first_buy_ts": 1761281930,
     "last_trade_ts": 1761283863,
     "launched_ts": 1759932655,
     "first_buy_sig": "4Lhfm653NSYcsy8EfNK2F6MHFw5tkCKQUyMAwDhUgmBeyH2yGrxjKzmw42nX1oRT22KE4H7GNFrSJbsuKEikQ6Yf",
     "verified": false,
     "flags": []
    },
    {
     "mint": "8BtoThi2ZoXnF7QQK1Wjmh2JuBw9FjVvhnGMVZ2vpump",
     "symbol": "DARK",
     "cost_usd": 4000.0,
     "proceeds_usd": 5098.13,
     "value_usd": 0.0,
     "profit_usd": 1098.13,
     "multiple": 1.27,
     "buys": 2,
     "sells": 5,
     "first_buy_ts": 1761278383,
     "last_trade_ts": 1761279343,
     "launched_ts": 1743784002,
     "first_buy_sig": "5cZTEUHgZNPxvzPkS2CpTGpemSrhAV1hqG5NkWSuxcrcGZQ4k1UWrPUENms6rJJykEbfhdgkhRATfmhCDXkfFaih",
     "verified": false,
     "flags": []
    },
    {
     "mint": "METvsvVRapdj9cFLzq4Tr43xK4tAjQfwX76z3n6mWQL",
     "symbol": "MET",
     "cost_usd": 1000.0,
     "proceeds_usd": 1031.33,
     "value_usd": 0.0,
     "profit_usd": 31.33,
     "multiple": 1.03,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761225606,
     "last_trade_ts": 1761226323,
     "launched_ts": 1761225449,
     "first_buy_sig": "2T97hTCV7FYnsWiRkSYSJAcRHgqhtT5AqnQupR4H8UASMHmNYfo5bcS6B72bFYV5bGh8vzx3cNwsNADUf1xBWrCP",
     "verified": true,
     "flags": []
    },
    {
     "mint": "2jYbUwgbBbN8JFZvQEQLuNYSRJ3F2aKPz1YAGQ4iV3fY",
     "symbol": "",
     "cost_usd": 500.0,
     "proceeds_usd": 557.71,
     "value_usd": 0.0,
     "profit_usd": 57.71,
     "multiple": 1.12,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761210275,
     "last_trade_ts": 1761210367,
     "launched_ts": null,
     "first_buy_sig": "iHj9Fm83XLEUrumW9UfGtsoBTUjjxP3E75Nh7h1LSn4K9GoPD5aLBihoyVc9NVCyArSNZHg7bA1PJDmrCj2hVUm",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EWP22PJqe9iwxMygaLBNJUtZeqcG7KH5mgX62BiABAGS",
     "symbol": "",
     "cost_usd": 500.0,
     "proceeds_usd": 549.47,
     "value_usd": 0.0,
     "profit_usd": 49.47,
     "multiple": 1.1,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761123713,
     "last_trade_ts": 1761123827,
     "launched_ts": null,
     "first_buy_sig": "5aoNFNB6koZeGdvbHPxAu8tHX52rxDn8ys1DDtuU2GQhJJe3s8FFWLNAjHvMWedo1r92JLVFDcqB8KyyeKSguMuz",
     "verified": false,
     "flags": []
    },
    {
     "mint": "9Yn6bnF3eKLqocUVMxduh7WWqgQZ8DvWQDYTX9Ncpump",
     "symbol": "zKSL",
     "cost_usd": 2000.0,
     "proceeds_usd": 2044.44,
     "value_usd": 0.0,
     "profit_usd": 44.44,
     "multiple": 1.02,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761119448,
     "last_trade_ts": 1761119471,
     "launched_ts": 1760895963,
     "first_buy_sig": "4qwCcX9AwzB9VRWfSVzZL1BatTHRD5jx3BMeTMkbhVda9xb9nTG1izQ34uMxTiCf3zBCPeUyaaoYndv7CBFAhSXh",
     "verified": false,
     "flags": []
    },
    {
     "mint": "2hXQn7nJbh2XFTxvtyKb5mKfnScuoiC1Sm8rnWydpump",
     "symbol": "",
     "cost_usd": 11000.0,
     "proceeds_usd": 12070.89,
     "value_usd": 0.0,
     "profit_usd": 1070.89,
     "multiple": 1.1,
     "buys": 6,
     "sells": 7,
     "first_buy_ts": 1761063060,
     "last_trade_ts": 1761322998,
     "launched_ts": null,
     "first_buy_sig": "2AF1c6hBdWVDUuPRfg4pVRTTnjqmYs78nzQQQigAwaRhcAVBzTpph6R2KLzqGAQZaehMHEgs8XjytbaKTNCXpMDj",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5eMfXSYdssCpnu63WtPprjbbR5YBJmSEnZGRvtuppump",
     "symbol": "",
     "cost_usd": 1000.0,
     "proceeds_usd": 843.82,
     "value_usd": 0.0,
     "profit_usd": -156.18,
     "multiple": 0.84,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1761050536,
     "last_trade_ts": 1761051359,
     "launched_ts": null,
     "first_buy_sig": "2UcP86DxARmvXtAeCSvK7iPJrJboTguSLs5V83hgHpsiw4i4PP1v74WpWqqw65sYG6xvxjxPGND1WXgEtExRXtVn",
     "verified": false,
     "flags": []
    },
    {
     "mint": "95Dogh33LWsLYGnuaYHHeF9G53CfGJo3G3PVp1g7izG4",
     "symbol": "",
     "cost_usd": 3000.0,
     "proceeds_usd": 3663.89,
     "value_usd": 0.0,
     "profit_usd": 663.89,
     "multiple": 1.22,
     "buys": 3,
     "sells": 6,
     "first_buy_ts": 1761045492,
     "last_trade_ts": 1761047195,
     "launched_ts": null,
     "first_buy_sig": "4TWXPZWkKcq1xBcgAqfg3qXkekaQDnaAhDWL45GX99BT1vmfzRt5M1RzqARrvWcsMyLB8vzZGpRN8aEdsMhaKZHD",
     "verified": false,
     "flags": []
    },
    {
     "mint": "2KchKijPuwnwC92LPWVjFjRwB3WxKtzx9bbXZ7kRpump",
     "symbol": "",
     "cost_usd": 2000.0,
     "proceeds_usd": 1969.91,
     "value_usd": 0.0,
     "profit_usd": -30.09,
     "multiple": 0.98,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1760945564,
     "last_trade_ts": 1760945825,
     "launched_ts": null,
     "first_buy_sig": "2pvsaWo3hCqQKPkvjGXEe3srU7qFrjBARGNiYZYSSqrnHCovBbEQMmFG95XKkni8gC1CCyfTEH7YfE4JYGfmh1za",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5u7LZHyCZa3mLT6G4Qj8AixjTht27PJRwgVpQw3Hpump",
     "symbol": "",
     "cost_usd": 2010.0,
     "proceeds_usd": 1876.25,
     "value_usd": 0.0,
     "profit_usd": -133.75,
     "multiple": 0.93,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1760900056,
     "last_trade_ts": 1760900874,
     "launched_ts": null,
     "first_buy_sig": "32jpdT5MT7ZyKXXNPWothR88vpj8mkmU4NyJSMxwwDAJXm7J6AD8sa8eFXNzdfyReaJGt1nF4MdKHCsrQEapQc6H",
     "verified": false,
     "flags": []
    },
    {
     "mint": "69LjZUUzxj3Cb3Fxeo1X4QpYEQTboApkhXTysPpbpump",
     "symbol": "CODEC",
     "cost_usd": 9999.77,
     "proceeds_usd": 10639.8,
     "value_usd": 0.0,
     "profit_usd": 640.04,
     "multiple": 1.06,
     "buys": 3,
     "sells": 2,
     "first_buy_ts": 1760897583,
     "last_trade_ts": 1760933522,
     "launched_ts": 1745531898,
     "first_buy_sig": "3VryGAqfdfGhjdukneqxitoAUP2RUsaQGwYuVXy6FBdXCySWeHJRDWNj8b4Nrwx6CGnxX4Zr29VxqSgjUcRWAHBE",
     "verified": true,
     "flags": []
    },
    {
     "mint": "GfpuU8x2N4C6zWC8PSdBHisfFEey56vEmntwiFEKpump",
     "symbol": "",
     "cost_usd": 2079.82,
     "proceeds_usd": 2127.35,
     "value_usd": 0.0,
     "profit_usd": 47.54,
     "multiple": 1.02,
     "buys": 2,
     "sells": 2,
     "first_buy_ts": 1760854819,
     "last_trade_ts": 1760867839,
     "launched_ts": null,
     "first_buy_sig": "4ufn1ctGwBZzXEa3skNTDx41WDoKdZpje7uAzp4HiGogF94M7MbJVcd1BL2LUrTbtQyE8eXxbsv7k3AG4QieQCfK",
     "verified": false,
     "flags": []
    },
    {
     "mint": "BANKJmvhT8tiJRsBSS1n2HryMBPvT5Ze4HU95DUAmeta",
     "symbol": "AVICI",
     "cost_usd": 121600.0,
     "proceeds_usd": 140947.95,
     "value_usd": 0.0,
     "profit_usd": 19347.95,
     "multiple": 1.16,
     "buys": 51,
     "sells": 110,
     "first_buy_ts": 1760807085,
     "last_trade_ts": 1761283422,
     "launched_ts": 1760806818,
     "first_buy_sig": "Tyo8iPGcXBYTg21VzYjNLQfHNCrrX3mo4ay1K5HPecK7Vohoga9ZHqhmN2DZaahErTWk7GfLeTvGwa3s7bXSREu",
     "verified": true,
     "flags": []
    },
    {
     "mint": "4v2FjoQAb2mVazCQEsrUr4DQFvNbvAEgQWKDmfzYpURK",
     "symbol": "SUPERMODEL",
     "cost_usd": 1200.0,
     "proceeds_usd": 1203.17,
     "value_usd": 0.0,
     "profit_usd": 3.17,
     "multiple": 1.0,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1760783980,
     "last_trade_ts": 1760786849,
     "launched_ts": 1760209529,
     "first_buy_sig": "vvweT9sGrCgzhzE9wPhfwS5dQAVDWhTemqzJBo9m1Yxv174m9GBiwJGB8PWqrM8G3J2GZKXGW5fFoqbnThqe82A",
     "verified": false,
     "flags": []
    },
    {
     "mint": "Aeqq7RW4pfKkAigceEzXV9BdshAym3dKjYF9jhQHpump",
     "symbol": "",
     "cost_usd": 1000.0,
     "proceeds_usd": 999.15,
     "value_usd": 0.0,
     "profit_usd": -0.85,
     "multiple": 1.0,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1760674577,
     "last_trade_ts": 1760674603,
     "launched_ts": null,
     "first_buy_sig": "61oR4XYEAKxCR7L67fUpN7TV8tAbur1CY29m98v3fGFP2DXDGfB6tjc4gWXEJXrcZYJpTzNnGH65U662DkPCtB7a",
     "verified": false,
     "flags": []
    },
    {
     "mint": "Kkkhb2uaCYwXoTrWC7CMPLa7T5UsbVVeeiQXrTSuZUT",
     "symbol": "",
     "cost_usd": 1500.0,
     "proceeds_usd": 1505.22,
     "value_usd": 0.0,
     "profit_usd": 5.22,
     "multiple": 1.0,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1760603657,
     "last_trade_ts": 1760604753,
     "launched_ts": null,
     "first_buy_sig": "4uoibytEsR1wcaF4PYZrcyvHe3bh22FDJfJP5Er4q99Ae8XCPMBd232HCEtxQpLfpef42pGVotvqgALULtunj1T1",
     "verified": false,
     "flags": []
    },
    {
     "mint": "C7MGcMnN8cXUkj8JQuMhkJZh6WqY2r8QnT3AUfKTkrix",
     "symbol": "",
     "cost_usd": 1000.0,
     "proceeds_usd": 1356.58,
     "value_usd": 0.0,
     "profit_usd": 356.58,
     "multiple": 1.36,
     "buys": 1,
     "sells": 3,
     "first_buy_ts": 1760602754,
     "last_trade_ts": 1760603848,
     "launched_ts": null,
     "first_buy_sig": "4W6LpKJewX7Lt9Zh7Z3Yp7Gq2M7uQfve8wsTaHuUbZWoe4LBEyACTkHYHntLebGPNwadE2Ymsj1uKzt328wfUau5",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5uGJhnR1EFbUtbifxMoQ25DeLcHLu6416DSezGcKpump",
     "symbol": "",
     "cost_usd": 1000.0,
     "proceeds_usd": 1042.03,
     "value_usd": 0.0,
     "profit_usd": 42.03,
     "multiple": 1.04,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1760534356,
     "last_trade_ts": 1760534605,
     "launched_ts": null,
     "first_buy_sig": "2kEYqU9Ac9vpUB8hVyrfKP2sTqu8dkE6gkq1CPLiGBP1BnaaRS9iNP77h3X2hn1umfcEzGzrZg26sJCZEruAq32y",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EuXmwrSj6rAPMwqdG7tM3wrJWwvS9yvxQNo2uHj2pump",
     "symbol": "Cockroach",
     "cost_usd": 1000.0,
     "proceeds_usd": 1213.83,
     "value_usd": 0.0,
     "profit_usd": 213.83,
     "multiple": 1.21,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1760451863,
     "last_trade_ts": 1760451901,
     "launched_ts": 1760448707,
     "first_buy_sig": "43DGHxy1JLmjWXuEnPmjxxLbvLt5exCupGCA2zRwrrs4kiwp7xBis6mbNJFm7Wm4scSzgagFg2G1fEq1LbEY7Z7r",
     "verified": false,
     "flags": []
    },
    {
     "mint": "2dPkLQi1WLkrbQbBAS9d8GHARF4oWQXFXrUbMq7bstar",
     "symbol": "STAR",
     "cost_usd": 12100.0,
     "proceeds_usd": 14296.92,
     "value_usd": 0.0,
     "profit_usd": 2196.92,
     "multiple": 1.18,
     "buys": 6,
     "sells": 17,
     "first_buy_ts": 1760451271,
     "last_trade_ts": 1760466418,
     "launched_ts": 1751328735,
     "first_buy_sig": "5sRsd6CH5KyDAw9eCz1YJ1JtP5ktksZbFkCYjpYVvXoZPmzw895FoRxHPGymdY45NsMWvhWvXHt7eAX8MLiVgK6X",
     "verified": false,
     "flags": []
    },
    {
     "mint": "3MLpX3VviXDhzZzQwFMHXSRSdXvWWsycLEt3xcTapump",
     "symbol": "",
     "cost_usd": 3900.0,
     "proceeds_usd": 4140.82,
     "value_usd": 0.0,
     "profit_usd": 240.82,
     "multiple": 1.06,
     "buys": 4,
     "sells": 1,
     "first_buy_ts": 1760419396,
     "last_trade_ts": 1760427278,
     "launched_ts": null,
     "first_buy_sig": "66pmc7unfV1rJwXpsDNNEYadmGT3GMek1CVTJiAgaSjdEn2aSAgG71b3KtaZxeky9HkPNLU6KrRxFRgF1BqAPa4r",
     "verified": false,
     "flags": []
    },
    {
     "mint": "63bpnCja1pGB2HSazkS8FAPAUkYgcXoDwYHfvZZveBot",
     "symbol": "BOT",
     "cost_usd": 2000.0,
     "proceeds_usd": 2001.89,
     "value_usd": 0.0,
     "profit_usd": 1.89,
     "multiple": 1.0,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1760389357,
     "last_trade_ts": 1760389405,
     "launched_ts": 1759882593,
     "first_buy_sig": "3qjn8HQMrcE7YiTRYtUmJaaLVV6mJJq7TqBRYwYNz4hbgLyC4ThrtixnRf7EgFwpoVTfhkpau6vhqrZpRsVSMT3z",
     "verified": true,
     "flags": []
    },
    {
     "mint": "JCeoBX79HfatfaY6xvuNyCHf86hwgkCCWDpEycVHtime",
     "symbol": "toly",
     "cost_usd": 4000.0,
     "proceeds_usd": 3956.14,
     "value_usd": 0.0,
     "profit_usd": -43.86,
     "multiple": 0.99,
     "buys": 4,
     "sells": 1,
     "first_buy_ts": 1760387258,
     "last_trade_ts": 1760414501,
     "launched_ts": 1740455212,
     "first_buy_sig": "4Hgp9Ub1eqTn6Ph96Kff3AtcAJjkwLjdThTmnb5gC3M5RPdvJiYLUq8TsL2hFJ31fJ7kvgmAviWCKXfNWnQVLnSt",
     "verified": true,
     "flags": []
    },
    {
     "mint": "G2pMCBjRQHHCkE79r9KAESvdhUCieWPZvX5GRFa3jCLg",
     "symbol": "",
     "cost_usd": 10500.0,
     "proceeds_usd": 10760.11,
     "value_usd": 0.0,
     "profit_usd": 260.11,
     "multiple": 1.02,
     "buys": 7,
     "sells": 4,
     "first_buy_ts": 1760386114,
     "last_trade_ts": 1761405404,
     "launched_ts": null,
     "first_buy_sig": "4NGdsbSEt7GAy1gx5muZqUEqHeyQw9zr4EVYGrmrzF7FfNhVcPezKnTRCa9ZVYwaYUETcGzcewaesximURtq6HjM",
     "verified": true,
     "flags": []
    },
    {
     "mint": "SW1TCHLmRGTfW5xZknqQdpdarB8PD95sJYWpNp9TbFx",
     "symbol": "SWTCH",
     "cost_usd": 40010.0,
     "proceeds_usd": 45360.15,
     "value_usd": 0.0,
     "profit_usd": 5350.15,
     "multiple": 1.13,
     "buys": 19,
     "sells": 37,
     "first_buy_ts": 1760364337,
     "last_trade_ts": 1761507468,
     "launched_ts": 1767486703,
     "first_buy_sig": "57d55VuhKC9ZaRkTi8w4LdiQRLKGy5ouEfCKUKcdPRPGVM6NUuSLKLyfkshoVGiTvJQpwvvHRZwyPhrA8yYdMzpV",
     "verified": false,
     "flags": [
      "no liquidity (dead / rugged)"
     ]
    },
    {
     "mint": "Egs8S3cnfyYHBHiczH5d6v2Xj47AiSaD8gXm9xLkBAGS",
     "symbol": "",
     "cost_usd": 5510.0,
     "proceeds_usd": 5500.2,
     "value_usd": 0.0,
     "profit_usd": -9.8,
     "multiple": 1.0,
     "buys": 14,
     "sells": 2,
     "first_buy_ts": 1760356947,
     "last_trade_ts": 1760376880,
     "launched_ts": null,
     "first_buy_sig": "FuGFXk6SAMXfFVQ4aRPVUK4aec1EZTMA7wcRz7WFSiQzKLFvECSX3eDvB56EAsNajgp4LcrhCiJpvuT2xpj4gbT",
     "verified": false,
     "flags": []
    },
    {
     "mint": "H8xQ6poBjB9DTPMDTKWzWPrnxu4bDEhybxiouF8Ppump",
     "symbol": "Tokabu",
     "cost_usd": 15000.0,
     "proceeds_usd": 15192.75,
     "value_usd": 0.0,
     "profit_usd": 192.75,
     "multiple": 1.01,
     "buys": 2,
     "sells": 2,
     "first_buy_ts": 1760285785,
     "last_trade_ts": 1761629574,
     "launched_ts": 1749256219,
     "first_buy_sig": "4N7eh32GaRnKNhPVqcdG8KKQRTY1CeZWhJSCcTaSvyyibSSFLuWzCddgm59RRpzX5K53bzbqrJvtbqjPaeu8nr2j",
     "verified": true,
     "flags": []
    }
   ]
  },
  {
   "wallet": "HLnpSz9h2S4hiLQ43rnSD9XkcUThA7B8hQMKmDaiTLcC",
   "tier": "REJECTED",
   "labels": [
    "early buyer on 5 big coins: FIGHT early $35, 1WIN early $52, stORE early $2,303"
   ],
   "sources": [
    "verified-early"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 5,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "CHvWpTWTZXUMvWfX7jmy8vhHbAqn6YvLc8wBxXYi4KiW",
   "tier": "REJECTED",
   "labels": [
    "early buyer on 3 big coins: ZCAT early $345, KNOTS early $632, RUSH early $95"
   ],
   "sources": [
    "verified-early"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 3,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "826Q2KchsUYtKqem76Ccqh2sACGNDwCfVTwerQdVpPZQ",
   "tier": "REJECTED",
   "labels": [
    "early buyer on 2 big coins: ZCAT early $81, RUSH early $97"
   ],
   "sources": [
    "verified-early"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 2,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "HXEY8jSPSua9KDqP3zhWLeNw5p7qF6gg8QNw6mKwSm5U",
   "tier": "REJECTED",
   "labels": [
    "early buyer on 2 big coins: ZCAT early $77, RUSH early $102"
   ],
   "sources": [
    "verified-early"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 2,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "GHJFdDSYx1kGg7nLTDZ7B468SqHsqySZwHRSxs4DgEVk",
   "tier": "REJECTED",
   "labels": [
    "early buyer on 2 big coins: ZCAT early $334, RUSH early $109"
   ],
   "sources": [
    "verified-early"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 2,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "7CgG2UJ2WqirVGHKeRhBynQi5a2Tm9M7PtEmadrYepso",
   "tier": "REJECTED",
   "labels": [
    "early buyer on 2 big coins: ZCAT early $62, KNOTS early $103"
   ],
   "sources": [
    "verified-early"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 2,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "nya666pQkP3PzWxi7JngU3rRMHuc7zbLK8c8wxQ4qpT",
   "tier": "REJECTED",
   "labels": [
    "early buyer on 2 big coins: Buttcoin early $45, TripleT early $34"
   ],
   "sources": [
    "verified-early"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 2,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "KPEF3xjDBQjdbt32n91KsEQWoL6QQRwN6sWtxdikDJR",
   "tier": "REJECTED",
   "labels": [
    "early buyer on 2 big coins: Buttcoin early $21, TripleT early $27"
   ],
   "sources": [
    "verified-early"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 2,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "EpTEt8zmLVuqed5AEQMWbi6eaycQht4z8UDYrAws71cq",
   "tier": "REJECTED",
   "labels": [
    "early buyer on 2 big coins: XFEE early $948, RUSH early $998"
   ],
   "sources": [
    "verified-early"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 2,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "omegoMAe1AMY5MFKQQr3JwXVy8F4eCvmBAfcpo8XAfq",
   "tier": "REJECTED",
   "labels": [
    "early buyer on 2 big coins: mihao early $201, TripleT early $90"
   ],
   "sources": [
    "verified-early"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 2,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6hcX7fVMzeRpW3d7XhFsxYw2CuePfgSMmouZxSiNLj1U",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun daily #1 Ataberkkkk ($67.6k)",
    "Pump.fun weekly #1 Ataberkkkk ($158.5k)",
    "Pump.fun monthly #4 Ataberkkkk ($148.3k)"
   ],
   "sources": [
    "pump.fun daily",
    "pump.fun weekly",
    "pump.fun monthly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "9qpucJgTkTVSbMPksG4fequu9STgFxr9AQmLN25MwiBV",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun daily #2 FrostxXBT ($38.5k)",
    "Pump.fun weekly #2 FrostxXBT ($92.9k)"
   ],
   "sources": [
    "pump.fun daily",
    "pump.fun weekly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "BAr5csYtpWoNpwhUjixX7ZPHXkUciFZzjBp9uNxZXJPh",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun daily #3 jackduvalcalls ($32.5k)",
    "Kolscan daily #1 Jack Duval🌊 ($34.9k)"
   ],
   "sources": [
    "pump.fun daily",
    "kolscan"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "AcoNeFQsTPYs7ZrH8RMWaxxGJTTQJJ4H5aTXmptaz5UK",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun daily #5 ily ($25.3k)",
    "Pump.fun weekly #10 ily ($32.2k)"
   ],
   "sources": [
    "pump.fun daily",
    "pump.fun weekly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "9Hzn1UBizDV62psvzcCEFpXj9qoRALPeU9nmu7XrUd3F",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun daily #8 chiefdom ($20.1k)",
    "Pump.fun weekly #5 chiefdom ($48.3k)"
   ],
   "sources": [
    "pump.fun daily",
    "pump.fun weekly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "GccvEcZqMrcNdp3CarCasGdN5dUfdQ4wZ6iQsk5myRzX",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun daily #4 SoloFNF ($30.5k)"
   ],
   "sources": [
    "pump.fun daily"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "FLjKtyJ4YhAkbVmq83wueBiaaTESTF6V8nV9Vx4TSRfy",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun daily #6 TOONFINITY ($23.9k)"
   ],
   "sources": [
    "pump.fun daily"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "46pEMbcvhaDhGfCrffh8aCxgHpFvfbR3QTH8CickEC9q",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun daily #7 kenoge ($22.8k)"
   ],
   "sources": [
    "pump.fun daily"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "8k1BPp8pCxq7RJxxBz3BUxvBjsfjhkHKnhr2WSQABGM9",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun daily #9 panic ($17.1k)"
   ],
   "sources": [
    "pump.fun daily"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "92HedMSGyfSjxMitZw4K5KDwHTadPbpTjVzjyEFfxLj3",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun daily #10 jxnwa ($16.6k)"
   ],
   "sources": [
    "pump.fun daily"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "GNK5wwYHzBUUpJPzPbZJ8owZVgEy6pmtfkd2QwM27PG6",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun weekly #3 MetaJeff_86 ($69.6k)"
   ],
   "sources": [
    "pump.fun weekly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "HbTVA7t5toTHWxEqkQgtbc5evifxJ9oGSSDrVJmmdZSF",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun weekly #6 navi9000x ($44.1k)"
   ],
   "sources": [
    "pump.fun weekly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "5appwEHWWAvCKR2QSyHeQ8iqKs91fEu13SSFpeb99JmU",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun weekly #7 TRrrrrr998 ($40.0k)"
   ],
   "sources": [
    "pump.fun weekly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6cn4MCKJQiykzxtfge6deWfkNRu4wVVKk1MGpTnZY63f",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun weekly #8 ShapeFN ($38.1k)"
   ],
   "sources": [
    "pump.fun weekly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "JD8ET3unTf4sCzQQsyKxL9ZKDawRnE6GbH1RZvw2YfRb",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun weekly #9 riskanonymous ($36.4k)"
   ],
   "sources": [
    "pump.fun weekly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "23cKMyD5BLnSyy7riTCjgbNj4sTbPQrC1Ei69X6HuAea",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun monthly #1 BoiledLongWhale ($239.3k)"
   ],
   "sources": [
    "pump.fun monthly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "BSWzqnWrir5s54Fa94GEwBi1CSAR1q6Nio9JGsPGFcy1",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun monthly #2 gtsby ($195.1k)"
   ],
   "sources": [
    "pump.fun monthly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "9BMzTpSo4URse1oN666pmexhdjpU1vA5p7LtroCFQdLU",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun monthly #3 Aurelius ($183.3k)"
   ],
   "sources": [
    "pump.fun monthly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "8ZN71XTdVo8yRovnGLmNgW3Tgniw6A4J3JGLvPD686FP",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun monthly #5 NateNateNateNat ($140.6k)"
   ],
   "sources": [
    "pump.fun monthly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "GeUnv1jmtviRbR7Gu1JnXSGkUMUgFVBHuEVQVpTaUX1W",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun monthly #6 Gladey ($117.1k)"
   ],
   "sources": [
    "pump.fun monthly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "4vw54BmAogeRV3vPKWyFet5yf8DTLcREzdSzx4rw9Ud9",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun monthly #7 notdecu ($112.5k)"
   ],
   "sources": [
    "pump.fun monthly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "EqiFgyNw6kgrmYstWyrP8VjKhka7XEmKTZzHSmwpr1Zb",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun monthly #8 banval ($108.9k)"
   ],
   "sources": [
    "pump.fun monthly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "EFmDSnRbFCHkUz3z9vVMahma725xe8zXoT1ru7ymwAgz",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun monthly #9 cefuli ($107.0k)"
   ],
   "sources": [
    "pump.fun monthly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "ardinRsN1mNYVeoJWTBsWeYeXvuR9UUDGMsCDKpb6AT",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun monthly #10 trunoest ($101.4k)"
   ],
   "sources": [
    "pump.fun monthly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "4Be9CvxqHW6BYiRAxW9Q3xu1ycTMWaL5z8NX4HR3ha7t",
   "tier": "REJECTED",
   "labels": [
    "Kolscan daily #2 Mitch ($18.6k)"
   ],
   "sources": [
    "kolscan"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "BQVz7fQ1WsQmSTMY3umdPEPPTm1sdcBcX9sP7o6kPRmB",
   "tier": "REJECTED",
   "labels": [
    "Kolscan daily #3 Limfork.eth ($17.3k)"
   ],
   "sources": [
    "kolscan"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "87rRdssFiTJKY4MGARa4G5vQ31hmR7MxSmhzeaJ5AAxJ",
   "tier": "REJECTED",
   "labels": [
    "Kolscan daily #4 Dior ($10.3k)"
   ],
   "sources": [
    "kolscan"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "2X4H5Y9C4Fy6Pf3wpq8Q4gMvLcWvfrrwDv2bdR8AAwQv",
   "tier": "REJECTED",
   "labels": [
    "Kolscan daily #5 Orange ($8,281)"
   ],
   "sources": [
    "kolscan"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "EeXvxkcGqMDZeTaVeawzxm9mbzZwqDUMmfG3bF7uzumH",
   "tier": "REJECTED",
   "labels": [
    "Kolscan daily #6 milito ($5,375)"
   ],
   "sources": [
    "kolscan"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "862TYSvRYoiHAK3F3WwTRYAfuGiQaGdxedN9AGvRGWo2",
   "tier": "REJECTED",
   "labels": [
    "Kolscan daily #7 Wugi ($4,048)"
   ],
   "sources": [
    "kolscan"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "8AtQ4ka3dgtrH1z4Uq3Tm4YdMN3cK5RRj1eKuGNnvenm",
   "tier": "REJECTED",
   "labels": [
    "Kolscan daily #8 peacefuldestroy ($3,902)"
   ],
   "sources": [
    "kolscan"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6HJetMbdHBuk3mLUainxAPpBpWzDgYbHGTS2TqDAUSX2",
   "tier": "REJECTED",
   "labels": [
    "Kolscan daily #9 LJC ($3,893)"
   ],
   "sources": [
    "kolscan"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "4cXnf2z85UiZ5cyKsPMEULq1yufAtpkatmX4j4DBZqj2",
   "tier": "REJECTED",
   "labels": [
    "Kolscan daily #10 WaiterG ($3,671)"
   ],
   "sources": [
    "kolscan"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "J9WiAZKf8JnCkHFL8fLCCXdEgdoLjLRqU2EGsDjdqYga",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #1 @change ($1.94M PnL, 486 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "5ECuREzbvnxfrmo9cnvrcfKLgMJ7zd2ZP1C3XbPKbHhd",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #1 @change ($1.94M PnL, 486 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 7
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "498g1rVnFcnjBjpfw1xyqA1WvgQXUU8RWuELjxkjAayQ",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #2 @frankdegods ($1.21M PnL, 1849 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "A5SEXYJY4jTEi6sjMLfZs5KAP8SVFvLDPDV67GgSSZSk",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #2 @frankdegods ($1.21M PnL, 1849 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 9
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "5fkAwNVpT8A1UHEnY62VEFpqgagdoP8FYrv5ideiQp5c",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #3 @_logjam ($1.06M PnL, 587 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "ExxadAeGwmrfS3NnHxEqWX3qmVTFNXhk7DmSScUpp1t3",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #3 @_logjam ($1.06M PnL, 587 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 2
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "DNnsNPYz1zj8hhc7amqGz3nKqRufurUEv7j4aYXB5zWH",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #4 @XVentures ($409.2k PnL, 18 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 18
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "BJVdVGjEGiGeC96iKWhBHTQP6Qdm4ADVVSPMzHa62ZvG",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #5 @lesabre ($408.0k PnL, 651 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "H3jGitWGsrMnuvsQcCJoDfS6spJGS4AKguagaa6EnfQX",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #5 @lesabre ($408.0k PnL, 651 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 2
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "DxM1hfY8FQ8dNGrucuJzhJcF8KRbjk8WBwrgKvQ9spPv",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #6 @ResellCalendar ($335.1k PnL, 2016 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "7TAMgUTRR2J8iUpPVuevFRFq8oX1kmhKTx4Y4BUNF9Eb",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #6 @ResellCalendar ($335.1k PnL, 2016 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "CQS9RZZvrBLC5uX5NhxwYEu7wvLtBpojvHbDgGFDu4bY",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #7 @airtightfish ($305.6k PnL, 216 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 1
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "F2hA2zDVnHyDUiMQ6b3K9Gx9A2JAxJn66ASH9xZ9LqbG",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #8 @collectible ($295.7k PnL, 948 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "3YECsvhnPBRJtWcPZgTQkczufpXdcAuHgZEDmH8vyRyS",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #8 @collectible ($295.7k PnL, 948 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 0
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "G2wabvFiiUBEAV4rxt5anZXhrTam2pet6Rok22Sm6TYF",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #9 @ThePrimeGreek ($283.0k PnL, 514 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "mDR91ufq4S2uSHa9E2PYL7xg4LwcQXaQFP7YK864a1z",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #10 @smol_intern ($280.2k PnL, 651 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "CJDjRAjigb3UdsjxaV7AiMchhJV6qAcc3SjrSLFyytE3",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #10 @smol_intern ($280.2k PnL, 651 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 47
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "BXNGvVv4g8XrQCgskm4J18UBMxxT9Dyo38gjFZhWESTU",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #11 @WaterySimpleBobolink ($275.6k PnL, 77 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 5
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "BCrTEXmWutwPz8qv6w1S5gDbaLnSLpXKM5kSGVWyyfxu",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #12 @remusofmars ($267.9k PnL, 1399 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "4WhFtDKcJGLoLAYbQm7iByw5h2sNQTTZF99v4y21T28L",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #12 @remusofmars ($267.9k PnL, 1399 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "CDL22EuTKoWeXpiStMWu9pLqLNSn5NkMG3nKoz1YRVUf",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #13 @Thokani ($262.8k PnL, 1980 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "CqKkAfaWHuMnszqBLcpN64VoifsEYQFFjjhj2PHnaG7d",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #13 @Thokani ($262.8k PnL, 1980 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 2
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "4WH9bN3VDzUa4kHAXxMCUvsqdpprvYXP3DejZdunTCKw",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #14 @BreakingBad ($225.5k PnL, 605 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "B4xaT8adLqGgRE2Tm6WpNPme3dJFapckgmufADMa1Exg",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #14 @BreakingBad ($225.5k PnL, 605 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 1
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "ENkZtLj1onzQRGnEeRkQfFzBeeY2dCeiQMXDzh8XbQbj",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #15 @game_for_one ($216.9k PnL, 542 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "DATMkmVrFbZt7isGoxyDSpAuF9vJycpkDKwhbf978eUw",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #15 @game_for_one ($216.9k PnL, 542 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "2rTpGAwaZ5o5UvKT4En4L2Q56JsuNBk5GWGhV3upW8q4",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #16 @Notepad_H ($212.0k PnL, 238 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 0
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "G2vhbPCG5jAbBjFCJnLBbGJco93r3iw1WuvmL8csvJMD",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #17 @surveillor ($210.9k PnL, 313 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "87LAffDgoMt6z48jk4ziPj1TSzULxcrannvuP18Y89mo",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #17 @surveillor ($210.9k PnL, 313 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 2
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6bxz5E93NJBXqubkT72nLzkkz9j2PMBbfPKi6qxGYXdW",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #18 @thebtcgoose ($201.3k PnL, 692 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "8MrpW1p1qwszV5KnAAdGdcXZvH9yibXz5jEGREdPiVyT",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #18 @thebtcgoose ($201.3k PnL, 692 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "Cf7qEdZzJg7uC4B3wV93UaabRXkaFrtdVjsiDTJhetNf",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #19 @jeetergriffin ($192.9k PnL, 358 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 3000
   },
   "reasons": [
    "too active (3,000+ transactions): bot / scalper, not a gem hunter",
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "ApPou4mC9jDrsidNRfgvQ5pLyVP2eQQhzvZdb8voKwHz",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #19 @jeetergriffin ($192.9k PnL, 358 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 0,
    "judged": 0,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 0,
    "min_multiple": null,
    "median_multiple": null,
    "best_multiple": null,
    "invested_usd": 0,
    "realized_usd": 0,
    "gem_profit_usd": 0,
    "hit_rate": null,
    "unverified": 0,
    "tx_count": 0
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": []
  },
  {
   "wallet": "DrxBsUd3ufx9Q8kc8Zts1SAavMccrAJcwrFzLf77d9o1",
   "tier": "REJECTED",
   "labels": [
    "Fomo top-50 #4 @XVentures ($409.2k PnL, 18 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 13,
    "judged": 13,
    "open": 0,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 12,
    "min_multiple": 0.02,
    "median_multiple": 0.17,
    "best_multiple": 1.43,
    "invested_usd": 136162.31,
    "realized_usd": -102338.66,
    "gem_profit_usd": 0,
    "hit_rate": 0.0,
    "unverified": 10,
    "tx_count": 355
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5",
    "13 trade(s) under 5x (worst 0.02x)",
    "10 trade(s) in coins Jupiter has not verified"
   ],
   "flags": [],
   "notes": [
    "257 trade(s) placed through the Fomo app"
   ],
   "data_source": "helius",
   "gems": [],
   "trades": [
    {
     "mint": "ApZuxdpzMrbEYTGEzeY9afh5pj9d6qPRJCTgQYiipbKg",
     "symbol": "CYBERLEEK",
     "cost_usd": 3131.2,
     "proceeds_usd": 3090.06,
     "value_usd": 0.0,
     "profit_usd": -41.15,
     "multiple": 0.99,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1795119041,
     "last_trade_ts": 1795221408,
     "launched_ts": 1786828046,
     "first_buy_sig": "uKhAkKPFpu76q9UuNc76KsvdZuyGRVCCGhMjioVe3QwMse6UoaT3FLANJ92QijkRm3AiF5Xe9e3LxzoYEuqocH7",
     "verified": true,
     "flags": []
    },
    {
     "mint": "BQxzR4pLkDw46gzbrkRjFuUSsgvN5BhTWHh6EXUwf3F",
     "symbol": "BINDER",
     "cost_usd": 2500.0,
     "proceeds_usd": 416.17,
     "value_usd": 0.0,
     "profit_usd": -2083.83,
     "multiple": 0.17,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1791299111,
     "last_trade_ts": 1791374469,
     "launched_ts": 1791298827,
     "first_buy_sig": "dE1xHyP6aHva8deGhJ9NVgnYdzfbMBsaRsastACasnqmhyMmxbBSr42iZzFNFMXJaehUjWbqEAEEo7PDqrKZ54C",
     "verified": false,
     "flags": []
    },
    {
     "mint": "CRaZHiaKgvEyykTjftkx4gMUeCA44bJtQ2HC27LBBWxh",
     "symbol": "",
     "cost_usd": 256.6,
     "proceeds_usd": 31.99,
     "value_usd": 0.0,
     "profit_usd": -224.61,
     "multiple": 0.12,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1787858099,
     "last_trade_ts": 1787859232,
     "launched_ts": null,
     "first_buy_sig": "3NJyZdKhZct23okv7TJRVLC5dPRL9DNVckvruVhz8dx4Eq5JC7uduLeKKh1yacvBDxp7xEZyxMkY18CSgB18jRjV",
     "verified": false,
     "flags": []
    },
    {
     "mint": "HmM1cLPgB53LweeaDmqSVZwJYQGpWjk1YDhDiCx6wAD",
     "symbol": "POKEMON",
     "cost_usd": 1971.34,
     "proceeds_usd": 1080.85,
     "value_usd": 0.0,
     "profit_usd": -890.49,
     "multiple": 0.55,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1786701807,
     "last_trade_ts": 1786713522,
     "launched_ts": 1786692058,
     "first_buy_sig": "41RxJBUT411mPC997SmAHwDchLovL7FmFRM77AzvQM4cj3qh4Y6NSZwruGCpeStQ68n8jSpXbapxiwRYTA278ovy",
     "verified": false,
     "flags": []
    },
    {
     "mint": "2vdtGEGFjyiUc465ZsEzTgSyAQmrAbgthf5HZoHxniga",
     "symbol": "",
     "cost_usd": 2003.71,
     "proceeds_usd": 44.58,
     "value_usd": 0.0,
     "profit_usd": -1959.13,
     "multiple": 0.02,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1786059171,
     "last_trade_ts": 1786208769,
     "launched_ts": null,
     "first_buy_sig": "48aCeKkzsNaccERdxreeFas6Y6S5auP5oSCx64AS5uVebEN3wYe7owKpFZYDAspRqX7dnaAcPqjJvCSXaJ3Eq6Y1",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5xhJC2F2q8Mgk1DYaMBTxNY8t8xDE7cdgTcv5cevpump",
     "symbol": "",
     "cost_usd": 200.0,
     "proceeds_usd": 98.0,
     "value_usd": 0.0,
     "profit_usd": -102.0,
     "multiple": 0.49,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1784989760,
     "last_trade_ts": 1785342946,
     "launched_ts": null,
     "first_buy_sig": "38skwvLkoRCZcELQgEGWydoKUtqcF5Lmg3E95XfKs4AA5Gr4bwJzm6M56VF26j7vTbP7zXQwaeJbJtmNjib6PBiW",
     "verified": false,
     "flags": []
    },
    {
     "mint": "AKXbMZ6HWnFHrnypuW66WGWfoKsdPbtT3aWN82V4fomo",
     "symbol": "",
     "cost_usd": 1000.0,
     "proceeds_usd": 91.46,
     "value_usd": 0.0,
     "profit_usd": -908.54,
     "multiple": 0.09,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1784727014,
     "last_trade_ts": 1784738976,
     "launched_ts": null,
     "first_buy_sig": "5aNg2RjVqHc6MZeSySMDCKVLGgpyu36bLHMjEXqSYJPo1HsvrqM5AtLw635CaBunWZZMman6ix6Vz2CiAEDKoKuh",
     "verified": false,
     "flags": []
    },
    {
     "mint": "EmcxFTNVDqyLHp11NvwvLZ4D7LKGbG9i7B8RF7dwpump",
     "symbol": "ZERO",
     "cost_usd": 105369.75,
     "proceeds_usd": 17638.52,
     "value_usd": 0.0,
     "profit_usd": -87731.23,
     "multiple": 0.17,
     "buys": 11,
     "sells": 6,
     "first_buy_ts": 1782816189,
     "last_trade_ts": 1795107126,
     "launched_ts": 1780599716,
     "first_buy_sig": "4m9LDniG4f1uTGsaoUtDuvqFWc9BS94k3S7w63G7ywpC3tfF5L1Pc6DNzLtFvG7HiasQqCFhkJYvvLrAcyMG9Pk5",
     "verified": true,
     "flags": [
      "token-for-token swap"
     ]
    },
    {
     "mint": "9ZkArkhhDMe19ToEUWnUiM75XWJxcTSF2vmKHM2Spump",
     "symbol": "",
     "cost_usd": 3114.27,
     "proceeds_usd": 347.41,
     "value_usd": 0.0,
     "profit_usd": -2766.86,
     "multiple": 0.11,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1782660671,
     "last_trade_ts": 1783495728,
     "launched_ts": null,
     "first_buy_sig": "4MeELTDQUJD45jjPTsA9MuKM7EaiziCEKijtoqjVrqkkuZTixka2BJkjaimcQhFPtivDfuRbJzsAj7vo4tyucZM6",
     "verified": false,
     "flags": []
    },
    {
     "mint": "5WrhAdqrtaBqzjoPEQ4bVkukQGCmR9mrcKeeifCKpump",
     "symbol": "",
     "cost_usd": 4325.97,
     "proceeds_usd": 6206.41,
     "value_usd": 0.0,
     "profit_usd": 1880.44,
     "multiple": 1.43,
     "buys": 2,
     "sells": 1,
     "first_buy_ts": 1781526719,
     "last_trade_ts": 1781541225,
     "launched_ts": null,
     "first_buy_sig": "3owuoArARQRLBgV2zgmENf3L99qH2zsM8rhxAvL7F57PtPELo82nkeyjqBQ56cG4yMnjA6YHc8ZLMv7GdEwmQWGu",
     "verified": false,
     "flags": []
    },
    {
     "mint": "7kkQU6AhUadtoszttEKprirvpgBihJHPoHVczebvi7i3",
     "symbol": "Chaton",
     "cost_usd": 2289.46,
     "proceeds_usd": 1906.19,
     "value_usd": 0.0,
     "profit_usd": -383.27,
     "multiple": 0.83,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1781524543,
     "last_trade_ts": 1781526707,
     "launched_ts": 1781482669,
     "first_buy_sig": "4HQAikKqm4CbPz6sT4mBwCzvBSHoruMxWc2wnZC7c2Vr88fJKfBMK3yuCAYsmySCitHrhNf5CbUY9gbYrFpbHinE",
     "verified": false,
     "flags": []
    },
    {
     "mint": "y4JiNFzBPofqiCpuDTcVq11nhUDQoDzeK1UBCoXxF9y",
     "symbol": "",
     "cost_usd": 5000.0,
     "proceeds_usd": 2212.2,
     "value_usd": 0.0,
     "profit_usd": -2787.8,
     "multiple": 0.44,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1779707355,
     "last_trade_ts": 1781775375,
     "launched_ts": null,
     "first_buy_sig": "5TG2ivZ39JNZSxdZyVf4xnpNztPVoZLVTjztCNXG3LBSh8zQ1vVnQeqiPRrtjRXY7J5DbpXLfJfYTetUkLPLdhom",
     "verified": false,
     "flags": []
    },
    {
     "mint": "F5tfztTnE4sYsMhZT5KrFpWvHmYSfJZoRjCuxKPbpump",
     "symbol": "Aliens",
     "cost_usd": 5000.0,
     "proceeds_usd": 659.82,
     "value_usd": 0.0,
     "profit_usd": -4340.18,
     "multiple": 0.13,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1778246848,
     "last_trade_ts": 1781775389,
     "launched_ts": 1771114106,
     "first_buy_sig": "32CxVB7cUjmcEizBMFZNx8KA1Zfr4bytFKjmWqQFWdHHr3CzprTJw3oCi72bMZjA49DyET75VBC4mghEKuBJms4b",
     "verified": true,
     "flags": []
    }
   ]
  },
  {
   "wallet": "Haq55KwC4zPkUu7f8LfC1uUSMnyH3hDmABjsURHenp19",
   "tier": "REJECTED",
   "labels": [
    "Pump.fun weekly #4 NoSleepCapital ($56.7k)"
   ],
   "sources": [
    "pump.fun weekly"
   ],
   "gem_hits_in_search": 0,
   "early_hits_in_search": 0,
   "stats": {
    "trades": 7,
    "judged": 5,
    "open": 2,
    "gems": 0,
    "wins_min_multiple": 0,
    "losses": 3,
    "min_multiple": 0.2,
    "median_multiple": 0.97,
    "best_multiple": 1.38,
    "invested_usd": 227143.86,
    "realized_usd": -203601.71,
    "gem_profit_usd": 0,
    "hit_rate": 0.0,
    "unverified": 5,
    "tx_count": 1055
   },
   "reasons": [
    "0 winning trade(s) (5x+ on verified coins); needs 5",
    "5 trade(s) under 5x (worst 0.20x)",
    "5 trade(s) in coins Jupiter has not verified"
   ],
   "flags": [],
   "notes": [],
   "data_source": "helius",
   "gems": [],
   "trades": [
    {
     "mint": "2uin5vkWvGf8zMqrFRmFkPjKfMphLKjJDiw1KDTWpump",
     "symbol": "PUMPCHAN",
     "cost_usd": 303.82,
     "proceeds_usd": 0.0,
     "value_usd": 217.04,
     "profit_usd": -303.82,
     "multiple": 0.71,
     "buys": 1,
     "sells": 0,
     "first_buy_ts": 1796924854,
     "last_trade_ts": 1796924854,
     "launched_ts": 1796923347,
     "first_buy_sig": "zkoofiwvpdoEADjAxQfuNbNdMr9ADnZtrMXMDDgnQgukAZbsN7XGBxmpnHY4x5vuq6hTRNWPhqa5qwcJVCU4d7G",
     "verified": false,
     "flags": []
    },
    {
     "mint": "A3H3i6NApqJhuW17dXV6jdfKcJPmrRdz9dyAufWBXqnD",
     "symbol": "bob",
     "cost_usd": 488.65,
     "proceeds_usd": 558.17,
     "value_usd": 0.0,
     "profit_usd": 69.52,
     "multiple": 1.14,
     "buys": 1,
     "sells": 2,
     "first_buy_ts": 1796922253,
     "last_trade_ts": 1796925345,
     "launched_ts": 1796920097,
     "first_buy_sig": "58qRBjvDtRd8kDWxGqQK8bXjm6LRZfw5WeZFtDgf2Q6imGudvZnD7a6LRCsmF89R3AtFm74ciDukWDmteC5wq9wB",
     "verified": false,
     "flags": []
    },
    {
     "mint": "6GmAFSYs4gk3FDao5FzzySQpPZaWsa4rUJHacpMpUNgx",
     "symbol": "STONK",
     "cost_usd": 134305.46,
     "proceeds_usd": 0.0,
     "value_usd": 185211.07,
     "profit_usd": -134305.46,
     "multiple": 1.38,
     "buys": 7,
     "sells": 0,
     "first_buy_ts": 1796422743,
     "last_trade_ts": 1796445070,
     "launched_ts": 1786531900,
     "first_buy_sig": "5UzYgy5Fecnqb8uAEzHpoKQeFUVfrNFwXF1sgsDq1qfUxPs4XDmq86EnqBV9UTodzq8SC4GTFKXmeRfGRpqKZwM8",
     "verified": true,
     "flags": []
    },
    {
     "mint": "A71nSsEwW4VdE9gEzxoUvYh2gSxHAsWr6LzyM8NZpump",
     "symbol": "",
     "cost_usd": 200.09,
     "proceeds_usd": 222.48,
     "value_usd": 0.0,
     "profit_usd": 22.38,
     "multiple": 1.11,
     "buys": 1,
     "sells": 1,
     "first_buy_ts": 1796421275,
     "last_trade_ts": 1796595076,
     "launched_ts": null,
     "first_buy_sig": "65ms1rB8MKA6fwALczJ8S7UHU9UDwQWtAJiYmT25Hg3Va71tjiyJJGG6J4XiFfseV1jPbGSxL6dG7qbKPaKhGbSy",
     "verified": false,
     "flags": []
    },
    {
     "mint": "MoR1whCWjcLiUqAan4GHLRcn8wK4Jktk2DyDryNmeta",
     "symbol": "MORI",
     "cost_usd": 38728.83,
     "proceeds_usd": 0.0,
     "value_usd": 37389.63,
     "profit_usd": -38728.83,
     "multiple": 0.97,
     "buys": 14,
     "sells": 0,
     "first_buy_ts": 1794612703,
     "last_trade_ts": 1796318870,
     "launched_ts": 1794597600,
     "first_buy_sig": "5qSYrFrg1ExupEz7SeYp4VJo5Cm7cncA7XLkyi9TivS4c2ARB6NQzy2BvWwZMWvQwgWFGJi5Fu7sW7av4ZsJdQQb",
     "verified": true,
     "flags": []
    },
    {
     "mint": "JAFqCQSpy5YinrsmixWSMaD7jTn4MytJRkyWvYPnY6ea",
     "symbol": "PANGEA",
     "cost_usd": 16782.85,
     "proceeds_usd": 3392.52,
     "value_usd": 0.0,
     "profit_usd": -13390.33,
     "multiple": 0.2,
     "buys": 6,
     "sells": 1,
     "first_buy_ts": 1792937655,
     "last_trade_ts": 1794612667,
     "launched_ts": 1792600463,
     "first_buy_sig": "5inNBfvF5NUU4A3mFVHfq4nxNV3QFWM77sFZHK4DAWvTzqNDPxtbJpoKNPgs1giNUDLruKB1726L94WRqHhxoVBo",
     "verified": false,
     "flags": []
    },
    {
     "mint": "CSocnzcRpgSCr1naKcNTieWZUxb6rABe45j844m7pump",
     "symbol": "Kimchi",
     "cost_usd": 36334.15,
     "proceeds_usd": 19368.98,
     "value_usd": 0.0,
     "profit_usd": -16965.17,
     "multiple": 0.53,
     "buys": 3,
     "sells": 1,
     "first_buy_ts": 1792561100,
     "last_trade_ts": 1792652524,
     "launched_ts": 1792537216,
     "first_buy_sig": "2jTbVzmMuDeJDsm9CB5D6XhhgVZEQWMywT6aKSnLX6r2uDLviCjA4EXWCvjiGRGeQWAeaPiiw5Enzsi3JHp4SxZQ",
     "verified": false,
     "flags": []
    }
   ]
  },
  {
   "wallet": "BvoCFJSmrUKn37nYiEMW6CJxb9ogPRmS4fqVbuhinWQq",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #20 @nfd ($190.8k PnL, 197 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6v9F7uyrpUFFAAbbFFgAkRPMv3UbakxvTWMaRvHsqdKk",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #20 @nfd ($190.8k PnL, 197 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "C481ZKiw4TZGs4EjNkhm6TB7s17swzmqAmCcNm73vGnW",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #21 @GuavaGuy2001 ($188.8k PnL, 85 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "Exk5RKp92du872nSU88frnnDprf8Efz9BPVdAfZvUxdy",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #21 @GuavaGuy2001 ($188.8k PnL, 85 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "FhsbQzAJWVDNwaH61cTo6XkkfEsmSYMZKs9VJHH32bVG",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #22 @fibs ($171.0k PnL, 681 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "GJcMxxQf27cYv2KLA26H6VTZdPfrneZ2HmvCdvMxxZfi",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #22 @fibs ($171.0k PnL, 681 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "AABkfEfGRJQ1bVYC6J62BuND3vMVAQr5kCiZzUV4bY9R",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #23 @C1phervoyager ($170.7k PnL, 1123 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "EmFaYsznEzQ1awoTyNxU9bi7wH9z2Xp2ufTRdY8pbYYQ",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #23 @C1phervoyager ($170.7k PnL, 1123 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "8tphd2joV1ssioBwjExKdvP2mXPKX4GD4nks6RPM3gVD",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #24 @quakerrz ($170.0k PnL, 194 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "BncpJ3BZFqLLYp84QrzJykrLYQhDmx77vzWbv9asccnR",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #24 @quakerrz ($170.0k PnL, 194 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "EMeBywiv1H4V6fPjgWo78VRxZCrPtDAyf4nvF71LJvvp",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #25 @nosanityxbt ($156.9k PnL, 3025 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "BaserSFmRTAh24rMb6vxcwYHwXc4pQkspY12fkSuXVTA",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #25 @nosanityxbt ($156.9k PnL, 3025 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "HpFQLQcHuH4roUx8jEAJNUUPAJwqUAZVodGMvdSrW3Y1",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #26 @notwashed ($154.7k PnL, 288 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6H8A751gYi8TCrHTGCyEvGeW66ymhCzir2ATuutQFsK8",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #26 @notwashed ($154.7k PnL, 288 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "H2QSGECp13sFLJgdTsDtayX3dk18Dm6sQMSQKcew7Xzk",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #27 @AvgJoesCrypto ($154.0k PnL, 191 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "5zVedvk9ffJKwaoueQWKEAAAa1nutXKhaqmFxzwmvVkW",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #27 @AvgJoesCrypto ($154.0k PnL, 191 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "DPAN2Vig8BokpQCCu4mtV1mTWYLS7ktKe1hHKVBcsayL",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #28 @OinkersRUs ($152.8k PnL, 740 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6pVvYMQgSUETvtUc4mBFZPxKW43k7R46jszFidbCKmWP",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #28 @OinkersRUs ($152.8k PnL, 740 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "A2vZY74JHBBwfjo3F1Bo5iiLXpABfAhmgdyfUGzABY9F",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #29 @pxblocito ($145.0k PnL, 245 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "4adD9hwgveKsfM4zHgLkEBbuPHAZetJDoigzZ6XSi8tk",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #29 @pxblocito ($145.0k PnL, 245 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6PHHrdzSesr3FM9EuP2q9p2tDrCFyGHM3LZLbdpGthGa",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #30 @atom_xyz ($144.7k PnL, 560 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "8TxELMcavVS8rpL8YutRDeuFyjNq7Z73RjuMC3nrY1b5",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #30 @atom_xyz ($144.7k PnL, 560 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "E1ba6cLZx5WftsJiXiEjpGTozort94GvFDy7MzL9Ns6j",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #31 @llonchain ($144.4k PnL, 1379 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "3ycQs8LWVVB4DeDe26qbaifECNVefMhQKuqMv4h97L2a",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #31 @llonchain ($144.4k PnL, 1379 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6bQSN4d6anoTwnE6XDPGLA9RV8cqZPeNJro4iQUsWmso",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #32 @wrld_sol ($142.2k PnL, 163 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "L1ZbujFMUoWLnA6zLzsRy2gdaNw4JEZMda4epGBBBVt",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #32 @wrld_sol ($142.2k PnL, 163 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "CEKh3LFALbngujZkoxb7DcND1K9xL7sPzs78ArKJNimn",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #33 @Greed ($141.8k PnL, 218 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "9KD1LxEXnJn4HyXZ57KdBxBzYvvRKkMXgarptz3cBzhg",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #33 @Greed ($141.8k PnL, 218 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "AhEpzb56KhW5EUbYKdV6A4MAC6hu6mptX6haRXkpeuNV",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #34 @letsdance ($141.0k PnL, 273 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "G94HLn9SuvSjyW3KEWfPJZQFCy33J59FGDASgFDVjRjV",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #34 @letsdance ($141.0k PnL, 273 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6XkGZFbSusrc7uUEQFTpbkjLpzQ5Q1JovPaZQTeBzZHz",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #35 @Roveryaps ($137.5k PnL, 643 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "GgDAijkjPdaXNdiPQyqKZuTDE6DeTXSYxrfvCjBorZst",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #36 @hihi33 ($135.1k PnL, 685 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "Bhkhub5XjRTjcoG4FnCgfNvymdhan8ZXTTbQYXfhf9rv",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #36 @hihi33 ($135.1k PnL, 685 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "3qBVJLMAWXCbW3nhz99T99in82zZeUHkbDeSDJThbN4Z",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #37 @0xleo ($132.9k PnL, 156 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "DXEt2s1HjB9xYNyfCgRBoyombgtPmS21qS8YRDhP5RN7",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #37 @0xleo ($132.9k PnL, 156 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "GFDVVq2e1JUqHquzX6z8pm34iXz2pE2K9WaDcZKuDSqC",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #38 @scalps ($123.3k PnL, 788 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "8Z29CzwUewr5YQgANfDBXjPo87BqphbtTU5Xu3TywyX",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #38 @scalps ($123.3k PnL, 788 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "CxNbb41BpnvDKLWkDs3aiSZT7Q2wCpCC3eYHV62Ko8Up",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #39 @ArtofConviction ($116.4k PnL, 25 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "DcbxVEezcXbCPiZKhCU3ZHeYXBfKeQxnDfCMPJ6vhUoo",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #40 @clewguo ($115.6k PnL, 89 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "CbfECPomSocQGCEdghcq1zkYEDSVUVP761QMnRXwvyD9",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #40 @clewguo ($115.6k PnL, 89 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "BFhpehgAFUcJPyM6kTY6VtWp3PQ4rcSG31cbNrew3aeq",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #41 @rawrxd ($115.6k PnL, 4 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6qX4Sqi4jDJpDC95ZA6URGSuasv1ef1btAKgF6h38YfH",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #42 @VexRex23 ($115.4k PnL, 124 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "1MZHGYQysPw3qaLX8GGFUZw9x9VKhKmnYBow1ZKLN9D",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #42 @VexRex23 ($115.4k PnL, 124 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "4HQJjSG8dUTYBud71fjW4rNBoUJDTPfnMCxsMoLyyHk8",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #43 @Gragas ($114.6k PnL, 133 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "5y6xrp3fjyZw2gfWMKPBLgeDuSPjiRXffmiaCdLYpYs9",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #43 @Gragas ($114.6k PnL, 133 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "4jXuYZRUUCWtxy5cYwx4oTBJmF73FywyAhVoPnBpmTBN",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #44 @real_y22 ($112.2k PnL, 277 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "FQVVU1zM6kj7uQcLGD3h6Afetc7NnrZg8knvJmoLLfq2",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #44 @real_y22 ($112.2k PnL, 277 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "HBMKgEgpLJicda1gpjBiQ2sTNs7NApZvMpuxiUuXUxSM",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #45 @_traderjay ($109.2k PnL, 233 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "G9kNVrM2Pk3CvVzne8JUEhWBTKbfXANJ6SstU7Wb9fnK",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #45 @_traderjay ($109.2k PnL, 233 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "9dbcLC76Cr32kkSt2ayEzkYxxptwtkyAnSYNUsnnzK8A",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #46 @xxxfomoxxx ($108.8k PnL, 1138 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "6bYPH9U4mHq6KJHvwxzRfMGFQEXBRaF3TQkkqcpmo5ve",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #46 @xxxfomoxxx ($108.8k PnL, 1138 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "GX9tvBC9NQTErzdQajY7xYf4mBtwmYFZiPTQ8iJjpMtF",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #47 @tayk4777777 ($108.1k PnL, 180 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "FYjYdpBi4pEJquQieBXNxGJriniv8sQT1TGRXJwAyzEc",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #47 @tayk4777777 ($108.1k PnL, 180 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "CSuQB2tUK9aEhvU4WgnSB5am3f2R7DP73iLMPMYssWSQ",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #48 @hehe ($106.5k PnL, 286 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "wDmcw4NRXtbNJKnDgekzYRWT8298US1MvTwejpxQSco",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #48 @hehe ($106.5k PnL, 286 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "DPUq1bDoAzHoapLaFAhH7Z3n8w8GqD4a1BwNCyivf5jc",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #49 @astaso1 ($103.1k PnL, 376 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "3FyBTtWvhzG5p1HuTDYUEFGu7eNCZAHvvRPweXWcZsiw",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #49 @astaso1 ($103.1k PnL, 376 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "316WvHCXTDJSH6PA1BQw4w4Zizky1J73hSRVCFL6U1im",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #50 @ZeMirch ($102.9k PnL, 400 trades)"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  },
  {
   "wallet": "yxkweHEpJgAacQq7vNuU9WaC1SgV26ywAwrBZo5Qzik",
   "tier": "ERROR",
   "labels": [
    "Fomo top-50 #50 @ZeMirch ($102.9k PnL, 400 trades) · in-app wallet"
   ],
   "sources": [
    "fomo-top50"
   ],
   "gem_hits_in_search": 0,
   "stats": {},
   "reasons": [
    "HttpError: HTTP 429 for https://mainnet.helius-rpc.com/?api-key=***: max usage reached"
   ],
   "flags": [],
   "notes": [],
   "gems": [],
   "trades": []
  }
 ]
};

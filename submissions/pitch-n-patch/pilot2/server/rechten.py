"""Wie mag wat binnen een sessie. De organisatie is hier al afgedwongen (db.py vraagt altijd op organisatie).

- Iedereen in de organisatie mag een sessie inzien.
- De verantwoordelijke mag alles: antwoorden, de stand (SEAL, archief, documentatie, actiepunten), toewijzen,
  processen kiezen.
- Een ander mag alleen een vraag beantwoorden die aan zijn rol is toegewezen, en alleen een toets invullen die aan
  zijn rol is toegewezen.
"""

from __future__ import annotations


def is_verantwoordelijke(ik: dict, sessie: dict) -> bool:
    return sessie["verantwoordelijke"] == ik["id"]


def mag_antwoorden(ik: dict, sessie: dict, vraag: str) -> bool:
    toewijzing = sessie["toewijzingen"].get(vraag)
    return is_verantwoordelijke(ik, sessie) or bool(toewijzing and toewijzing["rol"] == ik["rol"])


def mag_toets_invullen(ik: dict, sessie: dict, proces: dict) -> bool:
    return is_verantwoordelijke(ik, sessie) or proces.get("rol") == ik["rol"]

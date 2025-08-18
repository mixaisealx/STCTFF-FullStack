import hashlib

def SeededPseudoRandomGen(seed:str, start:int, count:int):
    mult = 1
    accumulator = 0
    for byt in hashlib.md5(seed.encode('utf-8')).digest():
        accumulator += byt * mult
        mult *= 256
    return start + accumulator % count
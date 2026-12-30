"""Byte Golf: swap the case of every ASCII letter.
Reads stdin, writes stdout with A-Z <-> a-z swapped, everything else unchanged.
"""
import sys
sys.stdout.write(sys.stdin.read().swapcase())

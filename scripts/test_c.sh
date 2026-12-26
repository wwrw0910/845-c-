#!/usr/bin/env bash
set -euo pipefail

TMP_BIN="/tmp/c_fushi_test"
PASS=0

get_input() {
  case "$1" in
    ex2_2_1_bmi.c) printf "68 1.75\n" ;;
    ex2_4_3_array_avg.c) printf "10 -2 20 30 -5 40 50 60\n" ;;
    ex3_1_4_char_macro.c) printf "Hello USTC 2026!\n" ;;
    ex3_3_4_quadratic.c) printf "1 -5 6\n" ;;
    ex3_3_5_switch_grade.c) printf "88\n" ;;
    ex3_3_7_gcd_reverse.c) printf "48 18 -12345\n" ;;
    ex3_3_16_classic_algo.c) printf "286\n" ;;
    ex3_4_3_insert_sort.c) printf "34 12 89 5 23 67 1 45\n" ;;
    ex3_5_1_struct_line.c) printf "0 0 1 2 2 4\n" ;;
    ex3_6_1_score_file.c) printf "101 Zhang 95.5\n102 Li 88.0\n103 Wang 91.5\n" ;;
    ex4_3_15_recursion.c) printf "10 255\n" ;;
    ex4_4_1_sort_search.c) printf "64\n" ;;
    ex5_3_16_josephus_dlist.c) printf "6 1 5\n" ;;
    *) printf "" ;;
  esac
}

while IFS= read -r f; do
  name=$(basename "$f")
  echo "==> Compiling $name ..."
  gcc -std=c11 -Wall -Wextra -Werror "$f" -o "$TMP_BIN" -lm
  inp=$(get_input "$name")
  if [ -n "$inp" ]; then
    printf "%b" "$inp" | "$TMP_BIN"
  else
    "$TMP_BIN"
  fi
  PASS=$((PASS + 1))
done < <(find examples practice -name '*.c' | sort)

rm -f "$TMP_BIN"
echo "ALL $PASS C PROGRAMS COMPILED & PASSED!"

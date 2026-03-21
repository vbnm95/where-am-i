import csv
import json
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
INPUT_CSV = PROJECT_ROOT / "income_distribution.csv"
INPUT_JSON = PROJECT_ROOT / "income_distribution.json"
OUTPUT_TS = PROJECT_ROOT / "lib" / "income-data.ts"


def to_int(value):
    if value is None:
        return 0
    if isinstance(value, int):
        return value
    value = str(value).strip().replace(",", "")
    if value == "":
        return 0
    return int(float(value))


def normalize_row(row):
    return {
        "year": to_int(row["year"]),
        "age_group": str(row["age_group"]).strip(),
        "income_min": to_int(row["income_min"]),
        "income_max": to_int(row["income_max"]),
        "subscriber_count": to_int(row["subscriber_count"]),
    }


def load_rows():
    if INPUT_CSV.exists():
        with open(INPUT_CSV, "r", encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            rows = [normalize_row(row) for row in reader]
        print(f"CSV 로드 완료: {INPUT_CSV}")
        return rows

    if INPUT_JSON.exists():
        with open(INPUT_JSON, "r", encoding="utf-8-sig") as f:
            data = json.load(f)
            if not isinstance(data, list):
                raise ValueError("JSON 파일은 배열(list) 형태여야 합니다.")
            rows = [normalize_row(row) for row in data]
        print(f"JSON 로드 완료: {INPUT_JSON}")
        return rows

    raise FileNotFoundError(
        "income_distribution.csv 또는 income_distribution.json 파일이 필요합니다."
    )


def build_ts(rows):
    rows = sorted(
        rows,
        key=lambda x: (x["year"], x["age_group"], x["income_min"], x["income_max"]),
        reverse=False,
    )

    body_lines = []
    for row in rows:
        body_lines.append(
            f'  {{ year: {row["year"]}, age_group: {json.dumps(row["age_group"], ensure_ascii=False)}, '
            f'income_min: {row["income_min"]}, income_max: {row["income_max"]}, '
            f'subscriber_count: {row["subscriber_count"]} }},'
        )

    content = f"""import type {{ IncomeRow }} from "@/lib/types";

export const incomeDistribution: IncomeRow[] = [
{chr(10).join(body_lines)}
];

export function getLatestLocalYear(): number | null {{
  if (incomeDistribution.length === 0) return null;
  return Math.max(...incomeDistribution.map((row) => row.year));
}}
"""
    return content


def main():
    rows = load_rows()

    if not rows:
        raise ValueError("변환할 데이터가 없습니다.")

    required_keys = {"year", "age_group", "income_min", "income_max", "subscriber_count"}
    for row in rows:
        missing = required_keys - set(row.keys())
        if missing:
            raise ValueError(f"필수 컬럼 누락: {missing}")

    OUTPUT_TS.parent.mkdir(parents=True, exist_ok=True)
    ts_content = build_ts(rows)

    with open(OUTPUT_TS, "w", encoding="utf-8") as f:
        f.write(ts_content)

    print(f"변환 완료: {OUTPUT_TS}")
    print(f"총 {len(rows)}개 행 작성")


if __name__ == "__main__":
    main()
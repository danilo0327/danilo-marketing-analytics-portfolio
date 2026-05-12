import json
import numpy as np
import pandas as pd

from sklearn.tree import DecisionTreeRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error


np.random.seed(42)


def generate_synthetic_data(n_rows=600):
    objectives = ["awareness", "consideration", "conversion"]
    platforms = ["Google Ads", "Meta Ads", "Amazon DSP", "TikTok", "The Trade Desk"]

    rows = []

    for _ in range(n_rows):
        objective = np.random.choice(objectives)
        platform = np.random.choice(platforms)
        budget = np.random.randint(3000, 100000)

        if objective == "awareness":
            cpm = np.random.uniform(5, 18)
            ctr = np.random.uniform(0.001, 0.008)
            cvr = np.random.uniform(0.002, 0.01)
            roas = np.random.uniform(0.5, 1.8)
            dpvr = np.random.uniform(0.002, 0.015)

        elif objective == "consideration":
            cpm = np.random.uniform(8, 25)
            ctr = np.random.uniform(0.005, 0.025)
            cvr = np.random.uniform(0.005, 0.025)
            roas = np.random.uniform(1.0, 2.8)
            dpvr = np.random.uniform(0.01, 0.05)

        else:
            cpm = np.random.uniform(12, 35)
            ctr = np.random.uniform(0.01, 0.04)
            cvr = np.random.uniform(0.015, 0.07)
            roas = np.random.uniform(1.8, 5.5)
            dpvr = np.random.uniform(0.02, 0.09)

        impressions = (budget / cpm) * 1000
        clicks = impressions * ctr
        cpc = budget / max(clicks, 1)
        conversions = clicks * cvr

        rows.append({
            "platform": platform,
            "objective": objective,
            "budget": budget,
            "impressions": round(impressions),
            "clicks": round(clicks),
            "ctr": round(ctr * 100, 3),
            "cpc": round(cpc, 2),
            "cpm": round(cpm, 2),
            "dpvr": round(dpvr * 100, 3),
            "roas": round(roas, 2),
            "cvr": round(cvr * 100, 3),
            "conversions": round(conversions)
        })

    return pd.DataFrame(rows)


def prepare_features(df):
    objective_map = {
        "awareness": 0,
        "consideration": 1,
        "conversion": 2
    }

    platform_map = {
        "Google Ads": 0,
        "Meta Ads": 1,
        "Amazon DSP": 2,
        "TikTok": 3,
        "The Trade Desk": 4
    }

    X = df[["budget", "objective", "platform"]].copy()
    X["objective"] = X["objective"].map(objective_map)
    X["platform"] = X["platform"].map(platform_map)

    y = df[[
        "impressions",
        "clicks",
        "ctr",
        "cpc",
        "cpm",
        "dpvr",
        "roas",
        "cvr",
        "conversions"
    ]]

    return X, y, objective_map, platform_map


def build_objective_benchmarks(df):
    benchmarks = {}

    for objective, group in df.groupby("objective"):
        benchmarks[objective] = {
            "avg_cpm": round(group["cpm"].mean(), 2),
            "avg_ctr": round(group["ctr"].mean(), 3),
            "avg_cvr": round(group["cvr"].mean(), 3),
            "avg_roas": round(group["roas"].mean(), 2),
            "avg_dpvr": round(group["dpvr"].mean(), 3),
            "avg_cpc": round(group["cpc"].mean(), 2)
        }

    return benchmarks


def main():
    df = generate_synthetic_data()
    df.to_csv("ml/synthetic_training_data.csv", index=False)

    X, y, objective_map, platform_map = prepare_features(df)

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42
    )

    model = DecisionTreeRegressor(max_depth=5, random_state=42)
    model.fit(X_train, y_train)

    predictions = model.predict(X_test)
    mae = mean_absolute_error(y_test, predictions)

    print(f"Model MAE: {mae:.2f}")

    benchmarks = build_objective_benchmarks(df)

    export = {
        "description": "Generic marketing performance benchmarks generated from synthetic training data.",
        "model_type": "DecisionTreeRegressor trained locally; simplified browser version uses objective benchmarks.",
        "objective_benchmarks": benchmarks,
        "objective_map": objective_map,
        "platform_map": platform_map
    }

    with open("ml/exported_model.json", "w") as f:
        json.dump(export, f, indent=2)

    print("Model metadata exported to ml/exported_model.json")
    print("Copy this file into js/model.json")


if __name__ == "__main__":
    main()
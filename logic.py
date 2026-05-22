from flask import Flask, render_template, request, redirect, url_for
import sqlite3

app = Flask(__name__)

def get_db_connection():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn

conn = get_db_connection()

conn.execute("""
CREATE TABLE IF NOT EXISTS dishes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
)
""")

conn.commit()
conn.close()

@app.route("/")
def index():

    conn = get_db_connection()

    dishes = conn.execute(
        "SELECT * FROM dishes"
    ).fetchall()

    conn.close()

    return render_template("index.html", dishes=dishes)

@app.route("/potatoes")
def potatoes():
    return render_template("potatoes.html")

@app.route("/add", methods=["POST"])
def add_dish():

    new_dish = request.form.get("dish")

    if new_dish:

        conn = get_db_connection()

        conn.execute(
            "INSERT INTO dishes (name) VALUES (?)",
            (new_dish,)
        )

        conn.commit()
        conn.close()

    return redirect(url_for("index"))


@app.route("/delete", methods=["POST"])
def delete_dish():

    dish_to_delete = request.form.get("dish")

    conn = get_db_connection()

    conn.execute(
        "DELETE FROM dishes WHERE name = ?",
        (dish_to_delete,)
    )

    conn.commit()
    conn.close()

    return redirect(url_for("index"))


if __name__ == "__main__":
    app.run(debug=True)
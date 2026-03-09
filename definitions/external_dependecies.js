[
    "movies",
    "user_rating_history",
    "ratings_for_additional_users"
]

.forEach(source => declare({
    database: "de-studies-lab",
    schema: "movielens_raw",
    name: source
}))

using Contact;
using Npgsql;

var builder = WebApplication.CreateBuilder(args);

// Comes from docker-compose.yml (ConnectionStrings__Db),
// or falls back to the Docker database on your Mac.
var connectionString = builder.Configuration.GetConnectionString("Db")
    ?? "Host=localhost;Port=5432;Username=site;Password=site;Database=site";

// One shared data source = a connection pool, like `pool` in the Node API.
builder.Services.AddSingleton(NpgsqlDataSource.Create(connectionString));

var app = builder.Build();

app.MapGet("/health", () => Results.Ok(new { status = "ok", service = "contact" }));

app.MapPost("/contact", async (ContactRequest request, NpgsqlDataSource db) =>
{
    // Honeypot: real people never see the hidden field, so only bots fill it.
    // Pretend it worked so the bot doesn't try again.
    if (!string.IsNullOrWhiteSpace(request.Website))
        return Results.Accepted();

    var errors = ContactValidator.Validate(request);
    if (errors.Count > 0)
        return Results.ValidationProblem(errors); // 400 with each field's errors

    // $1, $2, $3 are parameters, exactly like the Node API: no SQL injection.
    await using var command = db.CreateCommand(
        "INSERT INTO messages (name, email, body) VALUES ($1, $2, $3) RETURNING id");
    command.Parameters.Add(new NpgsqlParameter { Value = request.Name!.Trim() });
    command.Parameters.Add(new NpgsqlParameter { Value = request.Email!.Trim() });
    command.Parameters.Add(new NpgsqlParameter { Value = request.Message!.Trim() });

    var id = (int)(await command.ExecuteScalarAsync())!;
    return Results.Created($"/contact/{id}", new { id });
});

app.Run();
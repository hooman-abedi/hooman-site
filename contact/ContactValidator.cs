using System.Net.Mail;

namespace Contact;

// What the form sends. Website is a hidden "honeypot" field: only bots fill it in.
public record ContactRequest(string? Name, string? Email, string? Message, string? Website);

public static class ContactValidator
{
    public const int MaxName = 100;
    public const int MaxEmail = 200;
    public const int MaxMessage = 5000;

    // Returns field name -> error messages. Empty means valid.
    public static Dictionary<string, string[]> Validate(ContactRequest request)
    {
        var errors = new Dictionary<string, string[]>();
        var name = request.Name?.Trim() ?? "";
        var email = request.Email?.Trim() ?? "";
        var message = request.Message?.Trim() ?? "";

        if (name.Length == 0)
            errors["name"] = ["Enter your name."];
        else if (name.Length > MaxName)
            errors["name"] = [$"Keep your name under {MaxName} characters."];

        if (email.Length == 0)
            errors["email"] = ["Enter your email address."];
        else if (email.Length > MaxEmail || !MailAddress.TryCreate(email, out _))
            errors["email"] = ["Enter a valid email address, like name@example.com."];

        if (message.Length < 10)
            errors["message"] = ["Write at least 10 characters."];
        else if (message.Length > MaxMessage)
            errors["message"] = [$"Keep your message under {MaxMessage} characters."];

        return errors;
    }
}
using System.Text.Json;
using MioDesk.API.DTOs;
using MioDesk.API.Entities;

namespace MioDesk.API.Extensions;

public static class MappingExtensions
{
    private static readonly JsonSerializerOptions AttendanceJsonOptions = new(JsonSerializerDefaults.Web);

    public static UserResponse ToResponse(this User user) => new(user.Id, user.FullName, user.Email, user.Major, user.AvatarSeed);

    public static CourseResponse ToResponse(this Course course) => new(
        course.Id,
        course.Name,
        VisibleCourseCode(course.Code),
        course.Instructor,
        course.Room,
        course.Color,
        course.IsArchived,
        ParseAttendanceSlots(course.AttendanceSlotsJson));

    public static IReadOnlyList<AttendanceSlotDto?>? ParseAttendanceSlots(string? rawJson)
    {
        if (string.IsNullOrWhiteSpace(rawJson))
        {
            return null;
        }

        try
        {
            var parsed = JsonSerializer.Deserialize<List<AttendanceSlotDto?>>(rawJson, AttendanceJsonOptions);
            if (parsed is null)
            {
                return null;
            }

            var normalized = parsed.Take(3).ToList();
            while (normalized.Count < 3)
            {
                normalized.Add(null);
            }

            return normalized;
        }
        catch
        {
            return null;
        }
    }

    public static string SerializeAttendanceSlots(IEnumerable<AttendanceSlotDto?>? slots)
    {
        var normalized = (slots ?? Enumerable.Empty<AttendanceSlotDto?>())
            .Take(3)
            .Select(slot =>
                slot is not null && !string.IsNullOrWhiteSpace(slot.Date)
                    ? new AttendanceSlotDto(
                        slot.Date.Trim(),
                        string.IsNullOrWhiteSpace(slot.CreatedAt)
                            ? DateTime.UtcNow.ToString("O")
                            : slot.CreatedAt.Trim())
                    : null)
            .ToList();

        while (normalized.Count < 3)
        {
            normalized.Add(null);
        }

        return JsonSerializer.Serialize(normalized, AttendanceJsonOptions);
    }

    public static ScheduleResponse ToResponse(this ScheduleEntry entry) => new(
        entry.Id, entry.CourseId, entry.Course.Name, VisibleCourseCode(entry.Course.Code), entry.Course.Color, entry.DayOfWeek,
        entry.StartTime.ToString("HH:mm"), entry.EndTime.ToString("HH:mm"), entry.CustomRoom ?? entry.Course.Room);

    public static AcademicTaskResponse ToResponse(this AcademicTask task) => new(
        task.Id, task.Title, task.Description, task.Type, task.Status, task.Priority, task.StartDate, task.DueDate,
        task.Progress, task.Notes, task.CourseId, task.Course?.Name, task.Course?.Color,
        task.Status != AcademicTaskStatus.Completed && task.DueDate < DateTime.UtcNow);

    public static NoteResponse ToResponse(this CourseNote note) => new(
        note.Id, note.Title, note.Content, note.Color, note.IsPinned, note.IsImportant, note.SortOrder,
        note.CourseId, note.Course?.Name, note.UpdatedAt);

    public static NotificationResponse ToResponse(this Notification notification) => new(
        notification.Id, notification.Title, notification.Message, notification.Kind, notification.IsRead,
        notification.ActionUrl, notification.CreatedAt);

    private const string OptionalCourseCodePrefix = "~M";

    private static string VisibleCourseCode(string code)
    {
        return code.StartsWith(
            OptionalCourseCodePrefix,
            StringComparison.Ordinal
        )
            ? string.Empty
            : code;
    }
}

namespace MioDesk.API.DTOs;

public sealed record AttendanceSlotDto(string Date, string CreatedAt);
public sealed record UpdateCourseAttendanceRequest(IReadOnlyList<AttendanceSlotDto?> Slots);
public sealed record SyncAttendanceRequest(Dictionary<Guid, IReadOnlyList<AttendanceSlotDto?>> Courses);

public sealed record CourseRequest(string Name, string Code, string Instructor, string Room, string Color);
public sealed record CourseResponse(
    Guid Id,
    string Name,
    string Code,
    string Instructor,
    string Room,
    string Color,
    bool IsArchived,
    IReadOnlyList<AttendanceSlotDto?>? AttendanceSlots = null);

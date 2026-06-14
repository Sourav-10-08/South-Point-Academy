import { getEvents } from "@/lib/data";
import { deleteEvent } from "@/lib/actions/events";
import { formatDate, isUpcoming } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/page-header";
import { EventFormDialog } from "@/components/admin/event-form-dialog";
import { DeleteButton } from "@/components/admin/delete-button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage() {
  const events = await getEvents();

  return (
    <div>
      <AdminPageHeader
        title="Manage Events"
        description="Create and manage school events."
        action={<EventFormDialog />}
      />

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {events.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                  No events yet.
                </TableCell>
              </TableRow>
            )}
            {events.map((event) => (
              <TableRow key={event.id}>
                <TableCell className="font-medium">{event.title}</TableCell>
                <TableCell>{formatDate(event.event_date)}</TableCell>
                <TableCell className="text-muted-foreground">
                  {event.location || "—"}
                </TableCell>
                <TableCell>
                  <Badge variant={isUpcoming(event.event_date) ? "accent" : "secondary"}>
                    {isUpcoming(event.event_date) ? "Upcoming" : "Past"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <EventFormDialog event={event} />
                    <DeleteButton
                      action={deleteEvent.bind(null, event.id)}
                      itemName={event.title}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

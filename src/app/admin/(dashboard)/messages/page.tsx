import { getContactMessages } from "@/lib/data";
import { deleteMessage } from "@/lib/actions/messages";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatDate, truncate } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/page-header";
import {
  MessageDetailsDialog,
  MessageReadToggle,
} from "@/components/admin/message-actions";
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

export default async function AdminMessagesPage() {
  const messages = await getContactMessages();

  return (
    <div>
      <AdminPageHeader
        title="Contact Messages"
        description="View enquiries submitted through the contact form."
      />

      {!isSupabaseConfigured() && (
        <p className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
          Demo mode: contact messages are not stored until Supabase is
          configured.
        </p>
      )}

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>From</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                  No messages yet.
                </TableCell>
              </TableRow>
            )}
            {messages.map((m) => (
              <TableRow key={m.id} className={m.is_read ? "" : "bg-secondary/5"}>
                <TableCell>
                  <p className="font-medium">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.email}</p>
                </TableCell>
                <TableCell className="max-w-xs text-sm text-muted-foreground">
                  {truncate(m.message, 70)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(m.created_at)}
                </TableCell>
                <TableCell>
                  {m.is_read ? (
                    <Badge variant="secondary">Read</Badge>
                  ) : (
                    <Badge variant="accent">New</Badge>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <MessageDetailsDialog message={m} />
                    <MessageReadToggle id={m.id} isRead={m.is_read} />
                    <DeleteButton
                      action={deleteMessage.bind(null, m.id)}
                      itemName={`message from ${m.name}`}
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

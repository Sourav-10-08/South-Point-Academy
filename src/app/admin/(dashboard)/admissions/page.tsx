import { getAdmissions } from "@/lib/data";
import { deleteAdmission } from "@/lib/actions/admissions";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatDate } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/page-header";
import {
  AdmissionDetailsDialog,
  AdmissionStatusSelect,
} from "@/components/admin/admission-actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const dynamic = "force-dynamic";

export default async function AdminAdmissionsPage() {
  const admissions = await getAdmissions();

  return (
    <div>
      <AdminPageHeader
        title="Admission Applications"
        description="Review applications and update their status."
      />

      {!isSupabaseConfigured() && (
        <p className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
          Demo mode: applications submitted on the public site are not stored
          until Supabase is configured.
        </p>
      )}

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Class</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {admissions.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  No applications yet.
                </TableCell>
              </TableRow>
            )}
            {admissions.map((a) => (
              <TableRow key={a.id}>
                <TableCell>
                  <p className="font-medium">{a.student_name}</p>
                  <p className="text-xs text-muted-foreground">{a.parent_name}</p>
                </TableCell>
                <TableCell>{a.class_applied}</TableCell>
                <TableCell>
                  <p className="text-xs">{a.email}</p>
                  <p className="text-xs text-muted-foreground">{a.phone}</p>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(a.created_at)}
                </TableCell>
                <TableCell>
                  <AdmissionStatusSelect id={a.id} status={a.status} />
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <AdmissionDetailsDialog admission={a} />
                    <DeleteButton
                      action={deleteAdmission.bind(null, a.id)}
                      itemName={`${a.student_name}'s application`}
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

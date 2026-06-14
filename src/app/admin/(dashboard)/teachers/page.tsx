import Image from "next/image";
import { getTeachers } from "@/lib/data";
import { deleteTeacher } from "@/lib/actions/teachers";
import { AdminPageHeader } from "@/components/admin/page-header";
import { TeacherFormDialog } from "@/components/admin/teacher-form-dialog";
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

export default async function AdminTeachersPage() {
  const teachers = await getTeachers();

  return (
    <div>
      <AdminPageHeader
        title="Manage Teachers"
        description="Add, edit and remove faculty members."
        action={<TeacherFormDialog />}
      />

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Teacher</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Qualification</TableHead>
              <TableHead>Experience</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teachers.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                  No teachers yet. Add your first faculty member.
                </TableCell>
              </TableRow>
            )}
            {teachers.map((teacher) => (
              <TableRow key={teacher.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-muted">
                      {teacher.photo ? (
                        <Image
                          src={teacher.photo}
                          alt={teacher.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="flex h-full items-center justify-center text-sm font-semibold">
                          {teacher.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    <span className="font-medium">{teacher.name}</span>
                  </div>
                </TableCell>
                <TableCell>{teacher.subject}</TableCell>
                <TableCell className="text-muted-foreground">
                  {teacher.qualification}
                </TableCell>
                <TableCell>{teacher.experience}</TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <TeacherFormDialog teacher={teacher} />
                    <DeleteButton
                      action={deleteTeacher.bind(null, teacher.id)}
                      itemName={teacher.name}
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

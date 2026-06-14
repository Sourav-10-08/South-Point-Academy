import { getNews } from "@/lib/data";
import { deleteNews } from "@/lib/actions/news";
import { formatDate } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/page-header";
import { NewsFormDialog } from "@/components/admin/news-form-dialog";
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

export default async function AdminNewsPage() {
  const news = await getNews();

  return (
    <div>
      <AdminPageHeader
        title="Manage News"
        description="Publish news articles and pin important notices."
        action={<NewsFormDialog />}
      />

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Published</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {news.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="py-10 text-center text-muted-foreground">
                  No news posts yet.
                </TableCell>
              </TableRow>
            )}
            {news.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="max-w-xs truncate font-medium">
                  {item.title}
                </TableCell>
                <TableCell>{formatDate(item.created_at)}</TableCell>
                <TableCell>
                  {item.is_notice ? (
                    <Badge variant="accent">Notice</Badge>
                  ) : (
                    <Badge variant="secondary">News</Badge>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <NewsFormDialog news={item} />
                    <DeleteButton
                      action={deleteNews.bind(null, item.id)}
                      itemName={item.title}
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

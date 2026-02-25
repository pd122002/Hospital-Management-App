import AdminSidePanel from "@/app/admin/_components/AdminSidePanel";
import { requireAdmin } from "@/middleware/auth";
import ErrorModal from "@/components/modals/ErrorModal";

export default async function Layout({ children }) {
 const auth = await requireAdmin();
   if (!auth.authenticated) {
     return <ErrorModal message={auth.message} onClose='/' />;
   }
  return (
    <>
      <div className="flex min-h-screen min-w-full bg-gray-100">
    
      <AdminSidePanel />
      <div className="flex-1 flex flex-col ml-64">{children}</div>
    </div>
    </>
  );
}

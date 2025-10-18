import { useSidebar } from "../../context/SidebarContext";

const Backdrop: React.FC = () => {
  const { isMobileOpen, setIsMobileOpen } = useSidebar();

  return (
    isMobileOpen && (
      <div
        className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
        onClick={() => setIsMobileOpen(false)}
      />
    )
  );
};

export default Backdrop;

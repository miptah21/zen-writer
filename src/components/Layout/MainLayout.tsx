interface MainLayoutProps {
  children: React.ReactNode;
  isSidebarOpen?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, isSidebarOpen }) => {
  return (
    <>
      <div className={`fixed inset-0 pointer-events-none transition-opacity duration-500 z-[-1]
        bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_15%,rgba(0,0,0,0.5)_100%)]
        opacity-0 dark:opacity-100 
      `}></div>
      
      <main className={`
        w-full min-h-screen relative transition-all duration-500 ease-in-out
        ${isSidebarOpen ? 'pl-[260px]' : 'pl-0'}
      `}>
        {children}
      </main>
    </>
  );
};

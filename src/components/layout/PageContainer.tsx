interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageContainer({
  children,
  className = "",
}: PageContainerProps) {
  return (
    <main
      className={`mx-auto w-full max-w-5xl flex-1 bg-gray-50 px-4 py-8 sm:px-6 sm:py-12 animate-fade-in ${className}`}
    >
      {children}
    </main>
  );
}

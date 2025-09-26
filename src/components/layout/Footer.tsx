export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground">
          &copy; {currentYear} AgriLink+. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

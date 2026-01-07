import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-black">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            Next.js UI Component Library
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8">
            A comprehensive collection of beautiful, accessible UI components built with shadcn/ui
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/components">
              <Button size="lg">Explore Components</Button>
            </Link>
            <Link href="/examples">
              <Button size="lg" variant="outline">View Examples</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <Card>
            <CardHeader>
              <CardTitle>🎨 37+ Components</CardTitle>
              <CardDescription>
                Fully styled and customizable UI components
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Button, Input, Card, Dialog, Dropdown, Form, Table, Navigation, and many more ready-to-use components.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>⚡ TypeScript</CardTitle>
              <CardDescription>
                Built with type safety in mind
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Full TypeScript support with proper type definitions for all components and props.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>🎯 Tailwind CSS</CardTitle>
              <CardDescription>
                Utility-first CSS framework
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Easily customizable with Tailwind CSS v4 for rapid UI development.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>♿ Accessible</CardTitle>
              <CardDescription>
                ARIA compliant components
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Built on Radix UI primitives ensuring accessibility best practices.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>🌙 Dark Mode</CardTitle>
              <CardDescription>
                Built-in theme support
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Seamless dark mode support with easy theme customization.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>📱 Responsive</CardTitle>
              <CardDescription>
                Mobile-first design
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                All components are responsive and work perfectly on all screen sizes.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white dark:bg-zinc-800 rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Available Components</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-sm">
            {[
              "Accordion", "Alert", "Avatar", "Badge", "Breadcrumb",
              "Button", "Calendar", "Card", "Carousel", "Checkbox",
              "Collapsible", "Command", "Context Menu", "Dialog", "Dropdown Menu",
              "Form", "Hover Card", "Input", "Label", "Menubar",
              "Navigation Menu", "Pagination", "Popover", "Progress", "Radio Group",
              "Scroll Area", "Select", "Separator", "Sheet", "Skeleton",
              "Slider", "Sonner", "Switch", "Table", "Tabs",
              "Textarea", "Tooltip"
            ].map((component) => (
              <div key={component} className="px-3 py-2 bg-zinc-100 dark:bg-zinc-700 rounded">
                {component}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

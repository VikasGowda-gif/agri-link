import { ImageAnalysis } from "@/components/ImageAnalysis";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FlaskConical } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary-foreground bg-primary/80 rounded-lg p-4 inline-block shadow-md">
          AgriLink+
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground">
          Empowering Farmers with Technology. From AI-powered disease detection to a direct-to-consumer marketplace.
        </p>
      </section>

      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl md:text-3xl font-headline flex items-center justify-center gap-2">
            <FlaskConical className="w-8 h-8 text-primary" />
            AI Plant Disease Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ImageAnalysis />
        </CardContent>
      </Card>
    </div>
  );
}

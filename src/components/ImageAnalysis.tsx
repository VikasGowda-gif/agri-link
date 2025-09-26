'use client';

import { useState, useTransition, ChangeEvent, DragEvent, useRef } from 'react';
import Image from 'next/image';
import { UploadCloud, Leaf, FlaskConical, Sprout, Percent, X, Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { analyzeImageAction } from '@/app/actions';
import type { AnalyzeLeafImageOutput } from '@/ai/flows/analyze-leaf-image-for-disease';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function ImageAnalysis() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalyzeLeafImageOutput | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (selectedFile: File | null) => {
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      setFile(selectedFile);
      setResult(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else if(selectedFile) {
      toast({
        variant: 'destructive',
        title: 'Invalid File Type',
        description: 'Please select an image file.',
      });
    }
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFileChange(e.target.files?.[0] || null);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files?.[0] || null);
  };

  const handleAnalysis = () => {
    if (!file) return;

    startTransition(async () => {
      setResult(null);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async (event) => {
        const leafImageDataUri = event.target?.result as string;
        if (leafImageDataUri) {
          const response = await analyzeImageAction({ leafImageDataUri });
          if (response.success) {
            setResult(response.data);
          } else {
            toast({
              variant: 'destructive',
              title: 'Analysis Failed',
              description: response.error,
            });
          }
        }
      };
      reader.onerror = () => {
        toast({
          variant: 'destructive',
          title: 'Error Reading File',
          description: 'Could not read the selected image file.',
        });
      };
    });
  };

  const clearImage = () => {
    setImagePreview(null);
    setFile(null);
    setResult(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6">
      {!imagePreview ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          className={cn(
            'relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors',
            isDragging ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50 hover:bg-secondary'
          )}
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
            <p className="mb-2 text-sm text-muted-foreground">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-muted-foreground">PNG, JPG, or JPEG</p>
          </div>
          <input ref={fileInputRef} id="dropzone-file" type="file" accept="image/png, image/jpeg, image/jpg" className="hidden" onChange={onFileChange} />
        </div>
      ) : (
        <div className="relative w-full max-w-md mx-auto">
          <Image src={imagePreview} alt="Leaf preview" width={400} height={400} className="rounded-lg shadow-md w-full h-auto" />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 rounded-full h-8 w-8"
            onClick={clearImage}
            aria-label="Remove image"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      <div className="text-center">
        <Button onClick={handleAnalysis} disabled={!file || isPending} size="lg">
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Leaf className="mr-2 h-4 w-4" />
              Analyze Leaf
            </>
          )}
        </Button>
      </div>

      {result && (
        <Card className="shadow-inner bg-background/80">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <FlaskConical className="w-6 h-6 text-primary" />
              Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             {result.disease ? (
                <Alert variant={result.disease.toLowerCase() === 'healthy' ? 'default' : 'destructive'} className={result.disease.toLowerCase() === 'healthy' ? 'border-green-500' : ''}>
                    {result.disease.toLowerCase() === 'healthy' ? <CheckCircle className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                    <AlertTitle>{result.disease}</AlertTitle>
                    <AlertDescription>
                        {result.disease.toLowerCase() === 'healthy' ? 'The leaf appears to be healthy.' : `Potential disease identified: ${result.disease}.`}
                    </AlertDescription>
                </Alert>
             ) : (
                <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>No Disease Detected</AlertTitle>
                    <AlertDescription>The model could not identify a specific disease, the leaf may be healthy.</AlertDescription>
                </Alert>
             )}


            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2">
                <Percent className="w-4 h-4 text-muted-foreground" />
                Confidence Score
              </h3>
              <div className="flex items-center gap-4">
                <Progress value={result.confidence * 100} className="w-full" />
                <Badge variant="secondary" className="font-mono text-base">
                  {(result.confidence * 100).toFixed(1)}%
                </Badge>
              </div>
            </div>

            {result.remedies && result.remedies.length > 0 && (
                <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2">
                    <Sprout className="w-4 h-4 text-muted-foreground" />
                    Suggested Remedies
                </h3>
                <ul className="list-disc list-inside space-y-1 pl-2 text-sm text-muted-foreground bg-muted p-4 rounded-md">
                    {result.remedies.map((remedy, index) => (
                    <li key={index}>{remedy}</li>
                    ))}
                </ul>
                </div>
            )}
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground italic">Disclaimer: This AI analysis is for informational purposes only and is not a substitute for professional agricultural advice.</p>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}

import { ColdStorageForm } from '@/components/ColdStorageForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Warehouse } from 'lucide-react';

export default function ColdStoragePage() {
  return (
    <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg">
            <CardHeader className="text-center">
                <div className="mx-auto bg-primary/20 p-3 rounded-full w-fit">
                    <Warehouse className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl md:text-3xl font-headline mt-2">Cold Storage Booking</CardTitle>
                <CardDescription>
                Secure a spot for your produce in our temperature-controlled facilities.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ColdStorageForm />
            </CardContent>
        </Card>
    </div>
  );
}

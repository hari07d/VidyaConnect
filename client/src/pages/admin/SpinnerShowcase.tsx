import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  SpiritualSpinner, 
  OmSpinner, 
  LotusSpinner, 
  FlameSpinner, 
  PrayerSpinner, 
  WheelSpinner, 
  ChakraSpinner, 
  MandalaSpinner, 
  TempleSpinner,
  TilakSpinner
} from '@/components/ui/spiritual-spinner';
import { 
  LoadingOverlay, 
  PageLoadingOverlay, 
  FormLoadingOverlay, 
  DataLoadingOverlay, 
  MediaLoadingOverlay 
} from '@/components/ui/loading-overlay';

const spinnerVariants = [
  { name: 'Om', component: OmSpinner, variant: 'om', description: 'Sacred Om symbol spinner with spiritual vibration' },
  { name: 'Lotus', component: LotusSpinner, variant: 'lotus', description: 'Blooming lotus petals representing purity and enlightenment' },
  { name: 'Flame', component: FlameSpinner, variant: 'flame', description: 'Sacred flame symbolizing divine light and wisdom' },
  { name: 'Prayer', component: PrayerSpinner, variant: 'prayer', description: 'Star pattern representing prayers ascending to the divine' },
  { name: 'Wheel', component: WheelSpinner, variant: 'wheel', description: 'Dharma wheel representing the eternal cycle of spiritual growth' },
  { name: 'Chakra', component: ChakraSpinner, variant: 'chakra', description: 'Energy chakra spinner for spiritual alignment' },
  { name: 'Mandala', component: MandalaSpinner, variant: 'mandala', description: 'Sacred geometric mandala representing cosmic harmony' },
  { name: 'Temple', component: TempleSpinner, variant: 'temple', description: 'Temple structure symbolizing sacred space and devotion' },
  { name: 'Tilak', component: TilakSpinner, variant: 'tilak', description: 'Urdhva Pundra tilak with sacred markings and kumkum' }
];

const sizes = ['sm', 'md', 'lg', 'xl'] as const;

export default function SpinnerShowcase() {
  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');

  const showOverlay = (overlayType: string) => {
    setActiveOverlay(overlayType);
    setTimeout(() => setActiveOverlay(null), 3000);
  };

  return (
    <div className="space-y-8 p-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">Spiritual Loading Spinners</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Beautiful, culturally-appropriate loading indicators inspired by sacred symbols and spiritual themes
        </p>
      </div>

      {/* Size Selector */}
      <div className="flex justify-center space-x-2">
        <span className="text-sm font-medium text-gray-700 flex items-center mr-4">Size:</span>
        {sizes.map((size) => (
          <Button
            key={size}
            variant={selectedSize === size ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedSize(size)}
            className="capitalize"
          >
            {size}
          </Button>
        ))}
      </div>

      {/* Spinner Variants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {spinnerVariants.map((spinner) => {
          const Component = spinner.component;
          return (
            <Card key={spinner.variant} className="text-center">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">{spinner.name}</CardTitle>
                <CardDescription className="text-sm">{spinner.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-center py-6">
                  <Component size={selectedSize} />
                </div>
                <Badge variant="secondary" className="text-xs">
                  {spinner.variant}
                </Badge>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Loading Overlay Demos */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 text-center">Loading Overlay Examples</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="relative">
            <PageLoadingOverlay isLoading={activeOverlay === 'page'}>
              <CardHeader>
                <CardTitle>Page Loading</CardTitle>
                <CardDescription>Full page loading overlay with temple theme</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={() => showOverlay('page')}
                  className="w-full"
                >
                  Demo Page Loading
                </Button>
              </CardContent>
            </PageLoadingOverlay>
          </Card>

          <Card className="relative">
            <FormLoadingOverlay isLoading={activeOverlay === 'form'}>
              <CardHeader>
                <CardTitle>Form Loading</CardTitle>
                <CardDescription>Form submission overlay with prayer theme</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={() => showOverlay('form')}
                  className="w-full"
                >
                  Demo Form Loading
                </Button>
              </CardContent>
            </FormLoadingOverlay>
          </Card>

          <Card className="relative">
            <DataLoadingOverlay isLoading={activeOverlay === 'data'}>
              <CardHeader>
                <CardTitle>Data Loading</CardTitle>
                <CardDescription>Data fetching overlay with dharma wheel</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={() => showOverlay('data')}
                  className="w-full"
                >
                  Demo Data Loading
                </Button>
              </CardContent>
            </DataLoadingOverlay>
          </Card>

          <Card className="relative">
            <MediaLoadingOverlay isLoading={activeOverlay === 'media'}>
              <CardHeader>
                <CardTitle>Media Loading</CardTitle>
                <CardDescription>Media loading overlay with lotus theme</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={() => showOverlay('media')}
                  className="w-full"
                >
                  Demo Media Loading
                </Button>
              </CardContent>
            </MediaLoadingOverlay>
          </Card>
        </div>
      </div>

      {/* Custom Spinner Demo */}
      <Card>
        <CardHeader>
          <CardTitle>Custom Spiritual Spinner</CardTitle>
          <CardDescription>
            Customize your own spiritual spinner with different variants, sizes, and messages
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <label className="text-sm font-medium">Variant</label>
              <div className="grid grid-cols-2 gap-2">
                {spinnerVariants.map((variant) => (
                  <Button
                    key={variant.variant}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => {
                      // This could trigger a state change for a demo
                    }}
                  >
                    {variant.name}
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <label className="text-sm font-medium">Custom Messages</label>
              <div className="space-y-2 text-xs text-gray-600">
                <p>"Connecting with divine energy..."</p>
                <p>"Sacred transformation in progress..."</p>
                <p>"Awakening spiritual consciousness..."</p>
                <p>"Harmonizing cosmic vibrations..."</p>
              </div>
            </div>

            <div className="flex justify-center items-center">
              <SpiritualSpinner 
                variant="mandala" 
                size="xl" 
                message="Demonstrating custom spinner"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Implementation Examples */}
      <Card>
        <CardHeader>
          <CardTitle>Implementation Guide</CardTitle>
          <CardDescription>
            How to use spiritual spinners in your temple management application
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Basic Usage</h3>
              <div className="bg-gray-50 p-4 rounded-lg text-sm font-mono">
                <div className="space-y-2">
                  <div>{'<OmSpinner size="md" />'}</div>
                  <div>{'<LotusSpinner size="lg" />'}</div>
                  <div>{'<TempleSpinner size="xl" />'}</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">With Loading Overlay</h3>
              <div className="bg-gray-50 p-4 rounded-lg text-sm font-mono">
                <div className="space-y-2">
                  <div>{'<LoadingOverlay'}</div>
                  <div className="ml-4">{'isLoading={loading}'}</div>
                  <div className="ml-4">{'variant="prayer"'}</div>
                  <div className="ml-4">{'message="Processing..."'}</div>
                  <div>{'>'}</div>
                  <div className="ml-4">{'<YourContent />'}</div>
                  <div>{'</LoadingOverlay>'}</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
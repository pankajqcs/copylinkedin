export async function GET() {
  const mockProfiles = [
    { platform: 'Instagram', icon: 'instagram', account: '_brand_', status: 'Connected' },
    { platform: 'LinkedIn', icon: 'linkedin', account: '_brand_', status: 'Connected' },
    { platform: 'Pinterest', icon: 'pinterest', account: '_brand_', status: 'Connected' },
    { platform: 'LinkedIn', icon: 'linkedin', account: '_brand_', status: 'Connected' },
    { platform: 'LinkedIn', icon: 'linkedin', account: '_brand_', status: 'Connected' }
  ];

  return new Response(JSON.stringify(mockProfiles), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
}

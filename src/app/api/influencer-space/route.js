export async function GET() {
  const data = [
    {
      name: 'Arjun Patel',
      location: 'Delhi',
      tags: ['Fashion Influencer', 'Gamer'],
      instagram: '90K Followers',
      youtube: '95K Subs',
    },
    {
      name: 'Riya Sharma',
      location: 'Mumbai',
      tags: ['Art & Design', 'Fashion Influencer'],
      instagram: '70K Followers',
      youtube: '85K Subs',
    },
    {
      name: 'Karan Singh',
      location: 'Pune',
      tags: ['Sports', 'Gamer'],
      instagram: '40K Followers',
      youtube: '55K Subs',
    },
  ];
  return Response.json(data);
}

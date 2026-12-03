import { Button } from '@/components/ui/button';
import { BookOpen, Users, MessageCircle, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { icon: BookOpen, title: 'Courses', text: 'Enroll and manage your courses.' },
  { icon: Users, title: 'Study groups', text: 'Find classmates and create groups.' },
  { icon: MessageCircle, title: 'Chat', text: 'Talk with your group in real time.' },
  { icon: Calendar, title: 'Sessions', text: 'Schedule and track study sessions.' },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">GroupGenius</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A study group platform for students. Find classmates from your courses, join groups,
          chat, and schedule study sessions.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/login">Sign in</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/register">Create account</Link>
          </Button>
        </div>

        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature) => (
            <li key={feature.title} className="flex items-start gap-3 rounded-lg border p-4">
              <feature.icon className="w-5 h-5 mt-0.5 text-muted-foreground" />
              <div>
                <h2 className="font-medium">{feature.title}</h2>
                <p className="text-sm text-muted-foreground">{feature.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-sm text-muted-foreground">
          Test account: <span className="font-mono text-foreground">sarranm528@gmail.com</span> /{' '}
          <span className="font-mono text-foreground">lkjh0987</span>
        </p>
      </main>
    </div>
  );
};

export default Index;

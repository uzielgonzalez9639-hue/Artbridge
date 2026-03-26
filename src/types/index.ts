// Type definitions

type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
};


type Project = {
  id: string;
  title: string;
  description: string;
  userId: string;
};


type Commission = {
  id: string;
  projectId: string;
  userId: string;
  status: 'pending' | 'completed' | 'canceled';
};


type RootStackParamList = {
  Home: undefined;
  ProjectDetails: { projectId: string };
  CommissionForm: { projectId: string };
};


import { motion } from "framer-motion";
import { User, Code, School } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import TeamMember from "./TeamMember";

const TeamSection = () => {
  return (
    <Card className="mb-16 shadow-md bg-card">
      <CardHeader>
        <CardTitle className="flex items-center">
          <User className="w-5 h-5 mr-2 text-primary" />
          Meet the Author
        </CardTitle>
        <CardDescription>
          The talented student behind Career Compass
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-center">
          <TeamMember 
            name="Oum Halder" 
            role="Full Stack Developer" 
            description=""
            imageSrc="/lovable-uploads/de1cc39d-3c96-48cf-8e95-09fe3eb4613f.png"
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default TeamSection;

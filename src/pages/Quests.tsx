import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { 
  Search,
  Filter,
  MapPin,
  Clock,
  Users,
  Trophy,
  Zap,
  Shield,
  Star,
  Play,
  CheckCircle,
  ArrowRight
} from "lucide-react"
import questsBanner from "@/assets/quests-banner.webp"

export default function Quests() {
  const questCategories = [
    { name: "All Quests", count: 45, active: true },
    { name: "Beginner", count: 12, active: false },
    { name: "Intermediate", count: 18, active: false },
    { name: "Advanced", count: 10, active: false },
    { name: "Expert", count: 5, active: false },
  ]

  const featuredQuests = [
    {
      id: 1,
      title: "zkRollup Fundamentals",
      description: "Learn the basics of zkRollup technology and how it enables privacy-preserving scalability on Ethereum",
      difficulty: "Intermediate",
      duration: "2-3 hours",
      xpReward: 500,
      participants: 1247,
      progress: 75,
      status: "in-progress",
      tags: ["zkRollup", "Ethereum", "Scaling"],
      sponsor: "Scroll Foundation"
    },
    {
      id: 2,
      title: "NFT Collection Design Mastery",
      description: "Master the art of creating compelling NFT collections that tell a story and engage communities",
      difficulty: "Advanced",
      duration: "4-6 hours",
      xpReward: 750,
      participants: 892,
      progress: 0,
      status: "not-started",
      tags: ["NFT", "Design", "Community"],
      sponsor: "Zora Protocol"
    },
    {
      id: 3,
      title: "Privacy-First Creator Tools",
      description: "Build tools that protect creator privacy while enabling verification and collaboration",
      difficulty: "Expert",
      duration: "6-8 hours",
      xpReward: 1000,
      participants: 445,
      progress: 100,
      status: "completed",
      tags: ["Privacy", "ZK", "Tools"],
      sponsor: "Myndhaus Labs"
    },
    {
      id: 4,
      title: "Cross-Chain Asset Management",
      description: "Learn to manage and bridge digital assets across different blockchain networks securely",
      difficulty: "Advanced",
      duration: "3-4 hours",
      xpReward: 650,
      participants: 634,
      progress: 0,
      status: "not-started",
      tags: ["Cross-chain", "DeFi", "Assets"],
      sponsor: "LayerZero"
    },
    {
      id: 5,
      title: "Community Building for Creators",
      description: "Strategies for building engaged communities around your creative work and maintaining long-term relationships",
      difficulty: "Beginner",
      duration: "1-2 hours",
      xpReward: 300,
      participants: 2134,
      progress: 45,
      status: "in-progress",
      tags: ["Community", "Marketing", "Growth"],
      sponsor: "Lens Protocol"
    },
    {
      id: 6,
      title: "Writing Smart Contracts for Creators",
      description: "Learn to write and deploy smart contracts that automate creator workflows and revenue sharing",
      difficulty: "Expert",
      duration: "8-10 hours",
      xpReward: 1200,
      participants: 287,
      progress: 0,
      status: "not-started",
      tags: ["Smart Contracts", "Solidity", "Automation"],
      sponsor: "Ethereum Foundation"
    }
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-500/20 text-green-400 border-green-500/30"
      case "Intermediate": return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "Advanced": return "bg-purple-500/20 text-purple-400 border-purple-500/30"
      case "Expert": return "bg-red-500/20 text-red-400 border-red-500/30"
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-5 w-5 text-green-400" />
      case "in-progress": return <Play className="h-5 w-5 text-blue-400" />
      default: return <MapPin className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed": return "Completed"
      case "in-progress": return "Continue"
      default: return "Start Quest"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div 
        className="relative h-64 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${questsBanner})` }}
      >
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold text-gradient-primary mb-4">
              Learning Quests
            </h1>
            <p className="text-lg text-muted-foreground">
              Embark on privacy-preserving learning journeys that advance your creator skills and earn ZK-verified credentials
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">12</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </CardContent>
          </Card>
          
          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <Zap className="h-8 w-8 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold">2,847</div>
              <div className="text-sm text-muted-foreground">Total XP</div>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <Shield className="h-8 w-8 text-zk-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">5</div>
              <div className="text-sm text-muted-foreground">ZK Proofs</div>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <Star className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold">85%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search quests..."
                className="pl-10"
              />
            </div>
          </div>
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </Button>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {questCategories.map((category) => (
            <Button
              key={category.name}
              variant={category.active ? "default" : "outline"}
              size="sm"
              className="flex items-center space-x-2"
            >
              <span>{category.name}</span>
              <Badge variant="secondary" className="text-xs">
                {category.count}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Quests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {featuredQuests.map((quest) => (
            <Card key={quest.id} className="card-elevated hover-scale smooth-transition">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-2">
                  <Badge className={getDifficultyColor(quest.difficulty)}>
                    {quest.difficulty}
                  </Badge>
                  {getStatusIcon(quest.status)}
                </div>
                <CardTitle className="text-lg line-clamp-2">{quest.title}</CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {quest.description}
                </p>
              </CardHeader>
              
              <CardContent className="pt-0">
                {quest.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span>{quest.progress}%</span>
                    </div>
                    <Progress value={quest.progress} className="h-2" />
                  </div>
                )}

                <div className="flex flex-wrap gap-1 mb-4">
                  {quest.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {quest.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {quest.participants.toLocaleString()}
                  </div>
                  <div className="flex items-center">
                    <Zap className="h-4 w-4 mr-1" />
                    {quest.xpReward} XP
                  </div>
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 mr-1" />
                    ZK Verified
                  </div>
                </div>

                <div className="text-xs text-muted-foreground mb-4">
                  Sponsored by <span className="text-primary font-medium">{quest.sponsor}</span>
                </div>

                <Button 
                  className="w-full"
                  variant={quest.status === "completed" ? "secondary" : "default"}
                >
                  {getStatusText(quest.status)}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Load More Quests
          </Button>
        </div>
      </div>
    </div>
  )
}
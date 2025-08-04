import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Zap, 
  Users, 
  Trophy, 
  Shield, 
  TrendingUp, 
  MapPin,
  Coins,
  Sparkles,
  ArrowRight,
  Crown
} from "lucide-react"
import heroBackground from "@/assets/hero-background.webp"
import myndhausLogo from "@/assets/myndhaus-logo.webp"

export default function Dashboard() {
  const creatorStats = {
    currentClass: "Collaborator",
    nextClass: "Architect", 
    xp: 2847,
    xpToNext: 3500,
    questsCompleted: 12,
    collaborations: 8,
    zkCredentials: 5,
    guildRank: 23
  }

  const recentAchievements = [
    { title: "Quest Master", description: "Completed 10 learning quests", icon: Trophy, color: "guild-visual" },
    { title: "Privacy Pioneer", description: "Generated first ZK credential", icon: Shield, color: "guild-zk" },
    { title: "Team Player", description: "Joined 3 collaborations", icon: Users, color: "guild-mixed" },
  ]

  const activeQuests = [
    { title: "zkRollup Fundamentals", progress: 75, difficulty: "Intermediate", reward: "250 XP" },
    { title: "NFT Collection Design", progress: 45, difficulty: "Advanced", reward: "500 XP" },
    { title: "Cross-Chain Bridge Tutorial", progress: 20, difficulty: "Expert", reward: "750 XP" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div 
        className="relative h-80 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-4 mb-4">
              <img src={myndhausLogo} alt="Myndhaus" className="w-16 h-16 rounded-xl" />
              <div>
                <h1 className="text-4xl font-bold text-gradient-primary mb-2">
                  Welcome to Myndhaus
                </h1>
                <p className="text-lg text-muted-foreground">
                  Your zkRollup-native creator journey on Scroll zkEVM
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="text-sm">
                <Crown className="w-4 h-4 mr-1" />
                {creatorStats.currentClass}
              </Badge>
              <Badge className="zk-indicator text-sm">
                <Shield className="w-4 h-4 mr-1" />
                Privacy-First Creator
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="container mx-auto px-6 py-8">
        {/* Creator Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="card-elevated hover-glow lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>Creator Progression</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">
                    {creatorStats.currentClass} → {creatorStats.nextClass}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {creatorStats.xp} / {creatorStats.xpToNext} XP
                  </span>
                </div>
                <Progress 
                  value={(creatorStats.xp / creatorStats.xpToNext) * 100} 
                  className="h-3" 
                />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{creatorStats.questsCompleted}</div>
                    <div className="text-xs text-muted-foreground">Quests Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary">{creatorStats.collaborations}</div>
                    <div className="text-xs text-muted-foreground">Collaborations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-zk-primary">{creatorStats.zkCredentials}</div>
                    <div className="text-xs text-muted-foreground">ZK Credentials</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">#{creatorStats.guildRank}</div>
                    <div className="text-xs text-muted-foreground">Guild Rank</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-accent" />
                <span>Recent Achievements</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentAchievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50">
                    <achievement.icon className="h-5 w-5 mt-0.5 text-primary" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{achievement.title}</div>
                      <div className="text-xs text-muted-foreground">{achievement.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Quests */}
        <Card className="card-elevated mb-8">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span>Active Quests</span>
            </CardTitle>
            <Button variant="outline" size="sm">
              View All Quests
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeQuests.map((quest, index) => (
                <div key={index} className="p-4 border border-border rounded-lg hover-scale smooth-transition">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-medium text-sm">{quest.title}</h4>
                    <Badge 
                      variant="secondary" 
                      className={`text-xs ${
                        quest.difficulty === 'Expert' ? 'bg-destructive/20 text-destructive' :
                        quest.difficulty === 'Advanced' ? 'bg-accent/20 text-accent' :
                        'bg-primary/20 text-primary'
                      }`}
                    >
                      {quest.difficulty}
                    </Badge>
                  </div>
                  <Progress value={quest.progress} className="h-2 mb-3" />
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">{quest.progress}% complete</span>
                    <span className="text-primary font-medium">{quest.reward}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button 
            className="h-24 flex-col space-y-2 hover-scale smooth-transition"
            variant="outline"
          >
            <MapPin className="h-6 w-6" />
            <span>Start New Quest</span>
          </Button>
          
          <Button 
            className="h-24 flex-col space-y-2 hover-scale smooth-transition"
            variant="outline"
          >
            <Users className="h-6 w-6" />
            <span>Find Collaborators</span>
          </Button>
          
          <Button 
            className="h-24 flex-col space-y-2 hover-scale smooth-transition zk-indicator"
            variant="outline"
          >
            <Shield className="h-6 w-6" />
            <span>Generate ZK Proof</span>
          </Button>
          
          <Button 
            className="h-24 flex-col space-y-2 hover-scale smooth-transition"
            variant="outline"
          >
            <Coins className="h-6 w-6" />
            <span>Check Treasury</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
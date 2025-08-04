import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Users, 
  Crown, 
  Shield, 
  Sparkles,
  ArrowRight,
  UserPlus,
  TrendingUp,
  Award
} from "lucide-react"
import visualAlchemistsGuild from "@/assets/visual-alchemists-guild.webp"
import audioDreamersGuild from "@/assets/audio-dreamers-guild.webp"
import wordsmithsGuild from "@/assets/wordsmiths-guild.webp"
import zkPioneersGuild from "@/assets/zk-pioneers-guild.webp"
import mixedMediaHackersGuild from "@/assets/mixed-media-hackers-guild.webp"

export default function Guilds() {
  const guilds = [
    {
      id: "visual-alchemists",
      name: "Visual Alchemists",
      description: "Digital artists and visual designers crafting stunning NFT collections and immersive experiences",
      image: visualAlchemistsGuild,
      memberCount: 1247,
      activeProjects: 23,
      specialization: "Visual Art & Design",
      color: "guild-visual",
      featured: true,
      level: "Platinum",
      weeklyReward: "500 XP"
    },
    {
      id: "audio-dreamers", 
      name: "Audio Dreamers",
      description: "Musicians and sound artists creating audio experiences for the Web3 ecosystem",
      image: audioDreamersGuild,
      memberCount: 892,
      activeProjects: 15,
      specialization: "Music & Audio",
      color: "guild-audio",
      featured: false,
      level: "Gold",
      weeklyReward: "350 XP"
    },
    {
      id: "wordsmiths",
      name: "Wordsmiths",
      description: "Writers and storytellers building narrative experiences and content for creator communities",
      image: wordsmithsGuild,
      memberCount: 634,
      activeProjects: 18,
      specialization: "Writing & Storytelling",
      color: "guild-writing",
      featured: false,
      level: "Gold",
      weeklyReward: "400 XP"
    },
    {
      id: "zk-pioneers",
      name: "ZK Pioneers",
      description: "Zero-knowledge technology enthusiasts building privacy-first creator tools and protocols",
      image: zkPioneersGuild,
      memberCount: 445,
      activeProjects: 12,
      specialization: "ZK Development",
      color: "guild-zk",
      featured: true,
      level: "Diamond",
      weeklyReward: "750 XP"
    },
    {
      id: "mixed-media-hackers",
      name: "Mixed Media Hackers",
      description: "Cross-disciplinary creators experimenting with new forms of digital expression",
      image: mixedMediaHackersGuild,
      memberCount: 789,
      activeProjects: 21,
      specialization: "Mixed Media",
      color: "guild-mixed",
      featured: false,
      level: "Platinum",
      weeklyReward: "450 XP"
    }
  ]

  const userGuilds = ["visual-alchemists", "zk-pioneers"]

  const topMembers = [
    { name: "Alex Chen", guild: "Visual Alchemists", xp: 15420, avatar: "" },
    { name: "Maria Rodriguez", guild: "ZK Pioneers", xp: 14890, avatar: "" },
    { name: "Jordan Kim", guild: "Audio Dreamers", xp: 13650, avatar: "" },
    { name: "Sam Taylor", guild: "Wordsmiths", xp: 12980, avatar: "" },
  ]

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gradient-primary mb-2">Creator Guilds</h1>
          <p className="text-muted-foreground text-lg">
            Join specialized communities of creators sharing knowledge and collaborating on projects
          </p>
        </div>

        {/* Guild Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">{guilds.reduce((sum, guild) => sum + guild.memberCount, 0).toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Members</div>
            </CardContent>
          </Card>
          
          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <Sparkles className="h-8 w-8 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold">{guilds.reduce((sum, guild) => sum + guild.activeProjects, 0)}</div>
              <div className="text-sm text-muted-foreground">Active Projects</div>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <Crown className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold">{guilds.length}</div>
              <div className="text-sm text-muted-foreground">Active Guilds</div>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <Shield className="h-8 w-8 text-zk-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">{userGuilds.length}</div>
              <div className="text-sm text-muted-foreground">Your Guilds</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Guilds List */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">All Guilds</h2>
              <Button variant="outline" size="sm">
                <UserPlus className="h-4 w-4 mr-2" />
                Create Guild
              </Button>
            </div>

            <div className="space-y-4">
              {guilds.map((guild) => (
                <Card key={guild.id} className={`card-elevated hover-scale smooth-transition ${guild.color}`}>
                  <div className="flex">
                    <div 
                      className="w-32 h-32 bg-cover bg-center rounded-l-lg" 
                      style={{ backgroundImage: `url(${guild.image})` }}
                    />
                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="text-xl font-semibold">{guild.name}</h3>
                            {guild.featured && (
                              <Badge className="bg-primary/20 text-primary border-primary">
                                Featured
                              </Badge>
                            )}
                            {userGuilds.includes(guild.id) && (
                              <Badge className="bg-secondary/20 text-secondary border-secondary">
                                Member
                              </Badge>
                            )}
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {guild.specialization}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{guild.level}</div>
                          <div className="text-xs text-muted-foreground">{guild.weeklyReward}/week</div>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {guild.description}
                      </p>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {guild.memberCount.toLocaleString()} members
                          </span>
                          <span className="flex items-center">
                            <TrendingUp className="h-4 w-4 mr-1" />
                            {guild.activeProjects} active projects
                          </span>
                        </div>
                        
                        <Button 
                          size="sm" 
                          variant={userGuilds.includes(guild.id) ? "secondary" : "default"}
                        >
                          {userGuilds.includes(guild.id) ? "View Guild" : "Join Guild"}
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Top Guild Members */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-accent" />
                  <span>Top Members</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topMembers.map((member, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold">
                        {index + 1}
                      </div>
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="font-medium text-sm">{member.name}</div>
                        <div className="text-xs text-muted-foreground">{member.guild}</div>
                      </div>
                      <div className="text-sm font-medium text-primary">
                        {member.xp.toLocaleString()} XP
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Guild Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Invite Friends
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Rankings
                </Button>
                <Button className="w-full justify-start zk-indicator" variant="outline">
                  <Shield className="h-4 w-4 mr-2" />
                  Privacy Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
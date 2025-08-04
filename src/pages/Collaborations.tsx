import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { 
  Search,
  Plus,
  Users,
  Clock,
  DollarSign,
  Eye,
  MessageSquare,
  Heart,
  Share2,
  Filter,
  Handshake,
  Sparkles,
  Shield,
  ArrowRight
} from "lucide-react"
import collaborationBanner from "@/assets/collaboration-banner.webp"

export default function Collaborations() {
  const collaborationStats = {
    active: 8,
    completed: 12,
    applications: 3,
    revenue: 2.4
  }

  const activeCollaborations = [
    {
      id: 1,
      title: "Scroll zkEVM NFT Collection",
      description: "Creating a 10,000 piece generative NFT collection that showcases the benefits of zkRollup technology",
      type: "nft_drop",
      status: "active",
      initiator: {
        name: "Alex Chen",
        avatar: "",
        role: "Visual Artist"
      },
      collaborators: [
        { name: "Maria Rodriguez", avatar: "", role: "ZK Developer" },
        { name: "Jordan Kim", avatar: "", role: "Community Manager" }
      ],
      neededRoles: ["Smart Contract Developer"],
      budget: "$15,000",
      timeline: "6 weeks",
      applications: 12,
      privacy: "guild_only",
      tags: ["NFT", "zkRollup", "Scroll", "Generative Art"],
      progress: 65,
      lastUpdate: "2 hours ago"
    },
    {
      id: 2,
      title: "Web3 Creator Education Series",
      description: "Developing comprehensive educational content for creators transitioning from Web2 to Web3",
      type: "educational_content",
      status: "recruiting",
      initiator: {
        name: "Sam Taylor",
        avatar: "",
        role: "Content Creator"
      },
      collaborators: [
        { name: "Riley Chen", avatar: "", role: "Video Editor" }
      ],
      neededRoles: ["Blockchain Expert", "Graphic Designer"],
      budget: "$8,000",
      timeline: "4 weeks",
      applications: 8,
      privacy: "public",
      tags: ["Education", "Content", "Web3 Onboarding"],
      progress: 25,
      lastUpdate: "1 day ago"
    },
    {
      id: 3,
      title: "Privacy-First Music Platform",
      description: "Building a decentralized music streaming platform with zero-knowledge privacy features",
      type: "zk_experiment",
      status: "active",
      initiator: {
        name: "Quinn Morgan",
        avatar: "",
        role: "Audio Engineer"
      },
      collaborators: [
        { name: "Alex Rivera", avatar: "", role: "ZK Developer" },
        { name: "Casey Williams", avatar: "", role: "UI/UX Designer" },
        { name: "Taylor Johnson", avatar: "", role: "Backend Developer" }
      ],
      neededRoles: [],
      budget: "$25,000",
      timeline: "12 weeks",
      applications: 0,
      privacy: "zk_private",
      tags: ["Music", "Privacy", "ZK", "Platform"],
      progress: 40,
      lastUpdate: "4 hours ago"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-500/20 text-green-400 border-green-500/30"
      case "recruiting": return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "completed": return "bg-purple-500/20 text-purple-400 border-purple-500/30"
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getPrivacyIcon = (privacy: string) => {
    switch (privacy) {
      case "zk_private": return <Shield className="h-4 w-4 text-zk-primary" />
      case "guild_only": return <Users className="h-4 w-4 text-secondary" />
      default: return <Eye className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "nft_drop": return "guild-visual"
      case "educational_content": return "guild-writing"
      case "zk_experiment": return "guild-zk"
      case "music_collection": return "guild-audio"
      default: return "guild-mixed"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div 
        className="relative h-64 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${collaborationBanner})` }}
      >
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold text-gradient-primary mb-4">
              Collaboration Hub
            </h1>
            <p className="text-lg text-muted-foreground">
              Connect with creators using privacy-preserving matchmaking and build amazing projects together
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <Handshake className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">{collaborationStats.active}</div>
              <div className="text-sm text-muted-foreground">Active Projects</div>
            </CardContent>
          </Card>
          
          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <Sparkles className="h-8 w-8 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold">{collaborationStats.completed}</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <MessageSquare className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold">{collaborationStats.applications}</div>
              <div className="text-sm text-muted-foreground">Applications</div>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardContent className="p-4 text-center">
              <DollarSign className="h-8 w-8 text-zk-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">${collaborationStats.revenue}K</div>
              <div className="text-sm text-muted-foreground">Total Revenue</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Actions */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search collaborations..."
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center space-x-2">
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </Button>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Start Collaboration</span>
            </Button>
          </div>
        </div>

        {/* Collaborations List */}
        <div className="space-y-6">
          {activeCollaborations.map((collab) => (
            <Card key={collab.id} className={`card-elevated hover-scale smooth-transition ${getTypeColor(collab.type)}`}>
              <CardHeader>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <Badge className={getStatusColor(collab.status)}>
                      {collab.status}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      {getPrivacyIcon(collab.privacy)}
                      <span className="text-xs text-muted-foreground capitalize">
                        {collab.privacy.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Updated {collab.lastUpdate}
                  </div>
                </div>

                <CardTitle className="text-xl mb-2">{collab.title}</CardTitle>
                <p className="text-muted-foreground mb-4">{collab.description}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {collab.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardHeader>

              <CardContent>
                {/* Project Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center space-x-2 text-sm">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span>Budget: {collab.budget}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Timeline: {collab.timeline}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    <span>{collab.applications} applications</span>
                  </div>
                </div>

                {/* Progress Bar */}
                {collab.status === "active" && (
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Project Progress</span>
                      <span>{collab.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full smooth-transition" 
                        style={{ width: `${collab.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Team */}
                <div className="mb-6">
                  <h4 className="font-medium mb-3">Team</h4>
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center space-x-2">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={collab.initiator.avatar} />
                        <AvatarFallback>{collab.initiator.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-sm font-medium">{collab.initiator.name}</div>
                        <div className="text-xs text-muted-foreground">{collab.initiator.role} • Initiator</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    {collab.collaborators.map((collaborator, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Avatar className="w-6 h-6">
                          <AvatarImage src={collaborator.avatar} />
                          <AvatarFallback className="text-xs">{collaborator.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="text-xs font-medium">{collaborator.name}</div>
                          <div className="text-xs text-muted-foreground">{collaborator.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {collab.neededRoles.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <div className="text-sm text-muted-foreground mb-2">Looking for:</div>
                      <div className="flex flex-wrap gap-2">
                        {collab.neededRoles.map((role) => (
                          <Badge key={role} variant="outline" className="text-xs border-dashed">
                            + {role}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <button className="flex items-center space-x-1 hover:text-foreground smooth-transition">
                      <Heart className="h-4 w-4" />
                      <span>24</span>
                    </button>
                    <button className="flex items-center space-x-1 hover:text-foreground smooth-transition">
                      <Share2 className="h-4 w-4" />
                      <span>Share</span>
                    </button>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    {collab.neededRoles.length > 0 ? (
                      <Button size="sm">
                        Apply to Join
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    ) : (
                      <Button size="sm" variant="secondary">
                        Follow Progress
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Load More Collaborations
          </Button>
        </div>
      </div>
    </div>
  )
}
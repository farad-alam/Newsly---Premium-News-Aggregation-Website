import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function ArticleCard({
  article,
  hasSubscription,
  onDetailsClick,
}) {
  const {user} = useAuth()
  const isPremium = article.isPremium;
  
  const canViewDetails = !isPremium || hasSubscription;
  console.log("canview details", hasSubscription);
// console.log("article is in article CARD", article);
  return (
    <Card
      className={`h-full flex flex-col transition-all duration-200 hover:shadow-lg ${
        isPremium
          ? "border-2 border-amber-200 bg-gradient-to-br from-zinc-700 to-zinc-900"
          : "hover:shadow-md"
      }`}
    >
      <div className="relative">
        <img
          src={article.image || "/placeholder.svg"}
          alt={article.title}
          
          className="w-full h-48 object-cover rounded-t-lg"
        />

        {isPremium && (
          <div className="absolute top-2 right-2">
            <Badge className="bg-amber-500 hover:bg-amber-600 text-white">
              <Crown className="w-3 h-3 mr-1" />
              Premium
            </Badge>
          </div>
        )}
      </div>

      <CardHeader className="flex-grow">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-semibold line-clamp-2 leading-tight">
            {article.title}
          </CardTitle>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium">{article.publisher?.name}</span>
          <span>•</span>
          <span>{new Date(article.publishedDate).toLocaleDateString()}</span>
        </div>

        <CardDescription className="line-clamp-3 text-sm">
          {article.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-1">
          {article.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {article.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{article.tags.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Button
          onClick={() => onDetailsClick(article._id)}
          disabled={!canViewDetails}
          className={`w-full ${
            isPremium ? "bg-amber-600 hover:bg-amber-700" : ""
          }`}
          variant={isPremium ? "default" : "default"}
        >
          {!canViewDetails ? (
            <>
              <Lock className="w-4 h-4 mr-2" />
              Subscription Required
            </>
          ) : (
            "View Details"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}

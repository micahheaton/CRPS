import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import StartHere from "@/pages/start-here";
import Story from "@/pages/story";
import StoryLog from "@/pages/story/log";
import StoryChart from "@/pages/story/chart";
import Whispers from "@/pages/whispers";
import Crps101 from "@/pages/library/crps-101";
import Pnes101 from "@/pages/library/pnes-101";
import Research from "@/pages/library/research";
import GetHelp from "@/pages/get-help";
import ItalyPathway from "@/pages/get-help/italy-pathway";
import Crisis from "@/pages/get-help/crisis";
import Voices from "@/pages/voices";
import Atlas from "@/pages/atlas";
import Toolkits from "@/pages/toolkits";
import Book from "@/pages/book";
import Veneto from "@/pages/veneto";
import Contribute from "@/pages/contribute";
import Admin from "@/pages/admin";
import Disclosure from "@/pages/disclosure";
import Privacy from "@/pages/privacy";
import Disclaimer from "@/pages/disclaimer";
import Press from "@/pages/press";

import { RootLayout } from "@/components/layout/RootLayout";

const queryClient = new QueryClient();

function Router() {
  return (
    <RootLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/start-here" component={StartHere} />
        <Route path="/story" component={Story} />
        <Route path="/story/log" component={StoryLog} />
        <Route path="/story/chart" component={StoryChart} />
        <Route path="/whispers" component={Whispers} />
        <Route path="/library/crps-101" component={Crps101} />
        <Route path="/library/pnes-101" component={Pnes101} />
        <Route path="/library/research" component={Research} />
        <Route path="/get-help" component={GetHelp} />
        <Route path="/get-help/italy-pathway" component={ItalyPathway} />
        <Route path="/get-help/crisis" component={Crisis} />
        <Route path="/voices">
          <Voices />
        </Route>
        <Route path="/voices/stories">
          <Voices tab="stories" />
        </Route>
        <Route path="/voices/videos">
          <Voices tab="videos" />
        </Route>
        <Route path="/atlas" component={Atlas} />
        <Route path="/toolkits" component={Toolkits} />
        <Route path="/book" component={Book} />
        <Route path="/veneto" component={Veneto} />
        <Route path="/contribute" component={Contribute} />
        <Route path="/admin" component={Admin} />
        <Route path="/disclosure" component={Disclosure} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/disclaimer" component={Disclaimer} />
        <Route path="/press" component={Press} />
        <Route component={NotFound} />
      </Switch>
    </RootLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

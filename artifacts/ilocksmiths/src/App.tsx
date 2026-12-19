import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence, motion } from "framer-motion";
import NotFound from "@/pages/not-found";

import { Layout } from "@/components/layout/Layout";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import ServiceDetail from "@/pages/ServiceDetail";
import Pricing from "@/pages/Pricing";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import { AreasIndex, AreaPage } from "@/pages/Areas";
import OrderKeys from "@/pages/OrderKeys";
import OrderThankYou from "@/pages/OrderThankYou";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";

const queryClient = new QueryClient();

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function scrollToTop() {
  // "instant" overrides the smooth scrolling set on <html> in index.css.
  window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
}

function Router() {
  const [location] = useLocation();

  return (
    <Layout>
      {/* Start each new page at the top. Runs once the old page has faded out. */}
      <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
        <PageWrapper key={location}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/services" component={Services} />
            <Route path="/services/:slug" component={ServiceDetail} />
            <Route path="/pricing" component={Pricing} />
            <Route path="/about" component={About} />
            <Route path="/contact" component={Contact} />
            <Route path="/order-abs-master-keys" component={OrderKeys} />
            <Route path="/order-abs-master-keys/thank-you" component={OrderThankYou} />
            <Route path="/terms" component={Terms} />
            <Route path="/privacy" component={Privacy} />
            <Route path="/areas" component={AreasIndex} />
            <Route path="/areas/:slug" component={AreaPage} />
            <Route component={NotFound} />
          </Switch>
        </PageWrapper>
      </AnimatePresence>
    </Layout>
  );
}

function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")} ssrPath={ssrPath}>
          <Router />
        </WouterRouter>
        <Toaster theme="dark" />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

import LandingHero from "@/components/landing/LandingHero";
import LandingPlayStationAccounts from "@/components/landing/LandingPlayStationAccounts";
import LandingBuyPremimumAccounts from "@/components/landing/LandingBuyPremimumAccount";
import LandingCategories from "@/components/landing/LandingCategories";
import LandingDiscount from "@/components/landing/LandingDiscount";
import LandingWhyChoeseUs from "@/components/landing/LandingWhyChoeseUs";
import Footer from "@/components/Fotter";
import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-950 via-slate-900 to-slate-950">
      <LandingHero />
      <LandingPlayStationAccounts />
      <LandingBuyPremimumAccounts />
      <LandingCategories />
      <LandingDiscount />
      <LandingWhyChoeseUs />
    </div>
  );
}

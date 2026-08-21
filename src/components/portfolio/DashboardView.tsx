// @ts-nocheck
/* eslint-disable */
"use client";

import React from "react";
import { ProfileCard } from "./ProfileCard";
import { HoursGaugeCard } from "./HoursGaugeCard";
import { SkillMatrixCard } from "./SkillMatrixCard";
import { SkylineBannerCard } from "./SkylineBannerCard";
import { VinylAudioCard } from "./VinylAudioCard";
import { InteractiveGlobeCard } from "./InteractiveGlobeCard";

interface DashboardViewProps {
  onExploreProjects?: () => void;
}

export function DashboardView({ onExploreProjects }: DashboardViewProps) {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Top Bento Grid Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <ProfileCard onLearnMore={onExploreProjects} />
        <HoursGaugeCard />
        <SkillMatrixCard />
      </div>

      {/* Bottom Bento Grid Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <SkylineBannerCard />
        <VinylAudioCard />
        <div className="lg:col-span-2">
          <InteractiveGlobeCard />
        </div>
      </div>
    </div>
  );
}



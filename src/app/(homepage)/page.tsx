"use client";

import { useState } from "react";

import FilterSidebar from "./filters/FilterSidebar";
import ResourceListPanel from "./resources/ResourceListPanel";
import type { Resource } from "@/app/types/resource";
import MapView from "./map/Map";

export default function Home() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]); // for category filter
  const [selectedBoroughs, setSelectedBoroughs] = useState<string[]>([]); // for borough filter
  const [filteredResources, setFilteredResources] = useState<Resource[]>([]); // storing filtered resources based on the search query
  const [selectedResource, setSelectedResource] = useState<Resource | null>(
    null
  ); // moved to parent from ResourceCard to show details
  const [editResource, setEditResource] = useState<Resource | null>(null); // for suggest edit
  const [reviewResource, setReviewResource] = useState<Resource | null>(null);

  const handleToggleDetails = (resource: Resource) => {
    if (selectedResource?.id === resource.id) {
      setSelectedResource(null); // close if already selected
    } else {
      // if selecting resourceDetails close editresource card
      setEditResource(null);
      setSelectedResource(resource); // open if different or closed
    }
  };

  const handleSuggestEdit = (resource: Resource) => {
    if (editResource?.id === resource.id) {
      setEditResource(null);
    } else {
      // if selecting editResourceCard close resourceDetails card
      setSelectedResource(null);
      setEditResource(resource);
    }
  };

  const handleReviewResource = (resource: Resource) => {
    if (reviewResource?.id === resource.id) {
      setReviewResource(null);
    } else {
      setReviewResource(resource);
    }
  };

  return (
    <div className="flex h-[calc(100vh-90px)] text-black p-1">
      {/* Left: Filter Section */}
      <FilterSidebar
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
        selectedBoroughs={selectedBoroughs}
        setSelectedBoroughs={setSelectedBoroughs}
      />

      {/* Middle: Resource List */}

      <ResourceListPanel
        selectedCategories={selectedCategories}
        selectedBoroughs={selectedBoroughs}
        setFilteredResources={setFilteredResources}
        filteredResources={filteredResources}
        onViewDetails={handleToggleDetails}
        onSuggestEdit={handleSuggestEdit}
        onReviewClick={handleReviewResource}
      />
      <MapView
        resources={filteredResources}
        selectedResource={selectedResource}
        reviewResource={reviewResource}
        onReviewResource={setReviewResource}
        editResource={editResource}
        onSuggestEdit={handleSuggestEdit}
        onCloseAction={() => setSelectedResource(null)}
        onEditCloseAction={() => setEditResource(null)}
        onReviewCloseAction={() => setReviewResource(null)}
      />
    </div>
  );
}

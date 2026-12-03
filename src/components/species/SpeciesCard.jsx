import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import StatusBadge from './StatusBadge';
import { MapPin, Info, Plus, Trash2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SpeciesCard({
  species,
  selected,
  onSelect,
  onEnrichWithINaturalist,
  onDelete,
  index,
  isEnriching,
  isSingle = false
}) {
  const [showDetails, setShowDetails] = useState(false);

  const names = (
    <div className="flex items-start gap-2">
      <Checkbox
        checked={selected}
        onChange={(e) => {
          e.stopPropagation();
          onSelect(species);
        }}
        className="mt-1 shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h3 className="text-sm sm:text-base font-semibold italic text-bangor-red break-words leading-snug">
          {species.scientific_name}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 break-words">
          {species.common_name || '(no common name)'}
        </p>
      </div>
    </div>
  );

  const meta = (
    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
      <div className="flex items-center justify-between gap-2">
        <span className="text-slate-600">Status</span>
        <StatusBadge status={species.iucn_status} size="sm" />
      </div>
      {species.population_trend && (
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-600">Trend</span>
          <span className="font-semibold text-slate-900 capitalize">{species.population_trend}</span>
        </div>
      )}
      {species.observation_count > 0 && (
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-600">iNat Obs</span>
          <span className="font-semibold text-slate-900">{species.observation_count}</span>
        </div>
      )}
      {species.gbif_occurrence_count > 0 && (
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-600">GBIF</span>
          <span className="font-semibold text-slate-900">{species.gbif_occurrence_count}</span>
        </div>
      )}
    </div>
  );

  const tags = (
    <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-200">
      {species.data_source && (
        <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-xs">
          {species.data_source.split('+')[0].trim()}
        </span>
      )}
      {species.range_data_geojson && (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
          <MapPin className="w-2.5 h-2.5" /> Range
        </span>
      )}
      {species.is_new && (
        <span className="inline-block px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs">
          New
        </span>
      )}
    </div>
  );

  const actions = (
    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200">
      <Button
        onClick={(e) => {
          e.stopPropagation();
          setShowDetails(!showDetails);
        }}
        size="sm"
        variant="outline"
        className="text-xs flex-1 min-w-[80px]"
      >
        <Info className="w-3 h-3 mr-1" />
        {showDetails ? 'Hide' : 'Info'}
      </Button>

      {!species.inat_taxon_id && onEnrichWithINaturalist && (
        <Button
          onClick={(e) => {
            e.stopPropagation();
            onEnrichWithINaturalist(species);
          }}
          size="sm"
          disabled={isEnriching}
          className="text-xs flex-1 min-w-[90px] bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          {isEnriching ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Plus className="w-3 h-3 mr-1" />}
          {isEnriching ? 'Fetching…' : 'iNat Data'}
        </Button>
      )}

      {onDelete && (
        <Button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(species);
          }}
          size="sm"
          variant="ghost"
          className="text-xs text-red-500 hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 className="w-3 h-3 mr-1" />
          Delete
        </Button>
      )}
    </div>
  );

  const details = showDetails && (
    <div className="pt-2 border-t border-slate-100 text-xs space-y-1">
      {species.family && <p><span className="text-slate-600">Family:</span> {species.family}</p>}
      {species.genus && <p><span className="text-slate-600">Genus:</span> {species.genus}</p>}
      {species.kingdom && <p><span className="text-slate-600">Kingdom:</span> {species.kingdom}</p>}
      {species.range_description && (
        <p className="text-slate-600 line-clamp-2">{species.range_description}</p>
      )}
    </div>
  );

  const image = species.image_url ? (
    <img
      src={species.image_url}
      alt={species.scientific_name}
      loading="lazy"
      className="w-full aspect-[4/3] object-cover"
    />
  ) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="h-full"
    >
      <Card
        className={`cursor-pointer transition-all h-full overflow-hidden ${
          isSingle ? 'flex flex-col sm:flex-row' : 'flex flex-col'
        } ${selected ? 'ring-2 ring-bangor-red shadow-lg' : 'hover:shadow-md'}`}
        onClick={() => onSelect(species)}
      >
        {isSingle ? (
          <>
            {image && (
              <div className="w-full sm:w-2/5 shrink-0 self-start sm:self-center bg-slate-100">
                {image}
              </div>
            )}
            <div className="flex-1 min-w-0 p-4 sm:p-5 space-y-3">
              {names}
              {meta}
              {tags}
              {actions}
              {details}
            </div>
          </>
        ) : (
          <>
            {image}
            <div className="flex-1 flex flex-col p-3 sm:p-4 space-y-3">
              {names}
              {meta}
              {tags}
              <div className="mt-auto space-y-3">
                {actions}
                {details}
              </div>
            </div>
          </>
        )}
      </Card>
    </motion.div>
  );
}
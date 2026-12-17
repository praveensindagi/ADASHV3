import { Box, Typography } from '@mui/material'
import PieChartOutlineOutlined from '@mui/icons-material/PieChartOutlineOutlined'
import type { StatusSlice } from '../types'
import { STATUS_GREY } from '../lib/status'
import { tokens } from '../theme'
import { useCountUp } from '../hooks/interaction'
import { Bar, EmptyState, fadeInSx, SectionHeader, Surface } from './ui'
import { Ring3D } from './charts3d'

const SIZE = 210

export function BookingStatus({ slices, loading }: { slices?: StatusSlice[]; loading?: boolean }) {
  const total = (slices ?? []).reduce((sum, s) => sum + s.count, 0)
  const counted = useCountUp(total, !loading && total > 0, 1200)

  return (
    <Surface role="region" aria-labelledby="status-title" sx={{ height: '100%', p: { xs: 3, md: 4 } }}>
      <SectionHeader id="status-title" title="Booking Status" subtitle="All bookings by stage" />

      {loading ? (
        <Box aria-hidden sx={{ mt: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Box sx={{ width: SIZE, height: SIZE, borderRadius: '50%', overflow: 'hidden' }}>
            <Bar w={SIZE} h={SIZE} sx={{ borderRadius: '50%' }} />
          </Box>
          <Bar w="100%" h={96} sx={{ mt: 4 }} />
        </Box>
      ) : total === 0 ? (
        <EmptyState icon={PieChartOutlineOutlined} title="No bookings to chart" description="Booking stages will appear here." />
      ) : (
        <Box sx={fadeInSx}>
          <Box sx={{ position: 'relative', mx: 'auto', mt: 3, width: SIZE + 50, maxWidth: '100%' }}>
            <Ring3D
              ariaLabel={`Bookings by stage, ${total} in total: ${(slices ?? []).map((s) => `${s.count} ${s.status}`).join(', ')}.`}
              slices={(slices ?? []).map((s) => ({ label: s.status, value: s.count, color: STATUS_GREY[s.status] }))}
            />
            <Box sx={{ position: 'absolute', left: 0, right: 0, top: '40%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none' }}>
              <Typography variant="h4" component="span" sx={{ fontSize: '1.875rem', lineHeight: 1 }}>
                <span aria-hidden>{Math.round(counted)}</span>
                <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{total}</span>
              </Typography>
            </Box>
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 0.5 }}>Total bookings</Typography>

          <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 4, p: 0 }}>
            {(slices ?? []).map((s, i) => (
              <Box
                component="li"
                key={s.status}
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 1.5, borderTop: i ? `1px solid ${tokens.line}` : 0, fontSize: '0.8125rem' }}
              >
                <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'text.primary' }}>
                  <Box aria-hidden component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: STATUS_GREY[s.status] }} />
                  {s.status}
                </Box>
                <Box component="span" sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, fontVariantNumeric: 'tabular-nums' }}>
                  <Box component="span" sx={{ fontWeight: 500 }}>{s.count}</Box>
                  <Box component="span" sx={{ width: 44, textAlign: 'right', fontSize: '0.75rem', color: 'text.secondary' }}>
                    {((s.count / total) * 100).toFixed(1)}%
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Surface>
  )
}

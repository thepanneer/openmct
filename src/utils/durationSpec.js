/*****************************************************************************
 * Open MCT, Copyright (c) 2014-2024, United States Government
 * as represented by the Administrator of the National Aeronautics and Space
 * Administration. All rights reserved.
 *
 * Open MCT is licensed under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 * http://www.apache.org/licenses/LICENSE-2.0.
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
 * License for the specific language governing permissions and limitations
 * under the License.
 *
 * Open MCT includes source code licensed under additional open source
 * licenses. See the Open Source Licenses file (LICENSES.md) included with
 * this source code distribution or the Licensing information page available
 * at runtime from the About dialog for additional information.
 *****************************************************************************/

import { getPreciseDuration, millisecondsToDHMS } from './duration.js';

describe('duration utilities', () => {
  describe('millisecondsToDHMS', () => {
    it('handles zero and falsy values', () => {
      expect(millisecondsToDHMS(0)).toBe(' ');
      expect(millisecondsToDHMS(null)).toBe(' ');
      expect(millisecondsToDHMS(undefined)).toBe(' ');
    });

    it('formats sub-second and multi-unit durations', () => {
      expect(millisecondsToDHMS(500)).toBe('+ 500ms');
      expect(millisecondsToDHMS(1500)).toBe('+ 1s 500ms');
      expect(millisecondsToDHMS(90061005)).toBe('+ 1d 1h 1m 1s 5ms');
    });
  });

  describe('getPreciseDuration', () => {
    it('formats durations with milliseconds by default', () => {
      expect(getPreciseDuration(0)).toBe('00:00:00:00:000');
      expect(getPreciseDuration(90061005)).toBe('01:01:01:01:005');
    });

    it('omits milliseconds when excludeMilliSeconds is true', () => {
      expect(getPreciseDuration(90061005, { excludeMilliSeconds: true })).toBe('01:01:01:01');
    });

    it('formats days with D suffix when useDayFormat is true', () => {
      expect(getPreciseDuration(90061005, { useDayFormat: true })).toBe('1D 01:01:01:005');
      expect(getPreciseDuration(3661005, { useDayFormat: true })).toBe('01:01:01:005');
    });
  });
});
